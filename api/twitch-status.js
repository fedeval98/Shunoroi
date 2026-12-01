/* eslint-env node */

const DEFAULT_BROADCASTER_ID = '802802564'
const TWITCH_TOKEN_URL = 'https://id.twitch.tv/oauth2/token'
const TWITCH_STREAMS_URL = 'https://api.twitch.tv/helix/streams'
const TOKEN_REFRESH_BUFFER_MS = 60_000

let cachedToken = null
let tokenExpiresAt = 0

async function getAppAccessToken(clientId, clientSecret) {
  if (cachedToken && Date.now() < tokenExpiresAt) {
    return cachedToken
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'client_credentials',
  })

  const response = await fetch(TWITCH_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  })

  if (!response.ok) {
    throw new Error(`Twitch OAuth error: ${response.status}`)
  }

  const data = await response.json()
  cachedToken = data.access_token
  const expiresInMs = Number(data.expires_in || 3600) * 1000
  tokenExpiresAt = Date.now() + Math.max(expiresInMs - TOKEN_REFRESH_BUFFER_MS, 60_000)

  return cachedToken
}

async function fetchStream(broadcasterId, clientId, accessToken) {
  const url = `${TWITCH_STREAMS_URL}?user_id=${encodeURIComponent(broadcasterId)}`
  return fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Client-Id': clientId,
    },
  })
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  const clientId = process.env.TWITCH_CLIENT_ID
  const clientSecret = process.env.TWITCH_CLIENT_SECRET
  const broadcasterId = process.env.TWITCH_BROADCASTER_ID || DEFAULT_BROADCASTER_ID

  // Cache breve en el CDN de Vercel para respuesta instantánea y menos llamadas a Twitch
  res.setHeader('Cache-Control', 'public, s-maxage=45, stale-while-revalidate=60')

  if (!clientId || !clientSecret) {
    return res.status(200).json({
      isLive: false,
      configured: false,
      title: '',
      game: '',
      viewerCount: 0,
      startedAt: null,
    })
  }

  try {
    let token = await getAppAccessToken(clientId, clientSecret)
    let streamResponse = await fetchStream(broadcasterId, clientId, token)

    // Si el token en caché expiró o fue revocado, renovar una vez
    if (streamResponse.status === 401) {
      cachedToken = null
      tokenExpiresAt = 0
      token = await getAppAccessToken(clientId, clientSecret)
      streamResponse = await fetchStream(broadcasterId, clientId, token)
    }

    if (!streamResponse.ok) {
      throw new Error(`Twitch Helix error: ${streamResponse.status}`)
    }

    const payload = await streamResponse.json()
    const stream = Array.isArray(payload?.data) ? payload.data[0] : null

    if (!stream) {
      return res.status(200).json({
        isLive: false,
        configured: true,
        title: '',
        game: '',
        viewerCount: 0,
        startedAt: null,
      })
    }

    return res.status(200).json({
      isLive: true,
      configured: true,
      title: stream.title || '',
      game: stream.game_name || '',
      viewerCount: Number(stream.viewer_count) || 0,
      startedAt: stream.started_at || null,
    })
  } catch {
    return res.status(200).json({
      isLive: false,
      configured: true,
      title: '',
      game: '',
      viewerCount: 0,
      startedAt: null,
    })
  }
}
