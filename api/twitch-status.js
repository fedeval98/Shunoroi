/* eslint-env node */

const DEFAULT_BROADCASTER_ID = '802802564'
const DEFAULT_CHANNEL_LOGIN = 'shunoroi'
const TWITCH_TOKEN_URL = 'https://id.twitch.tv/oauth2/token'
const TWITCH_STREAMS_URL = 'https://api.twitch.tv/helix/streams'
const DECAPI_BASE = 'https://decapi.me/twitch'
const TOKEN_REFRESH_BUFFER_MS = 60_000
const UPSTREAM_TIMEOUT_MS = 6_000

let cachedToken = null
let tokenExpiresAt = 0

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS)
  try {
    return await fetch(url, { ...options, signal: controller.signal })
  } finally {
    clearTimeout(timeoutId)
  }
}

async function getAppAccessToken(clientId, clientSecret) {
  if (cachedToken && Date.now() < tokenExpiresAt) {
    return cachedToken
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'client_credentials',
  })

  const response = await fetchWithTimeout(TWITCH_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  })

  if (!response.ok) {
    throw new Error(`oauth_${response.status}`)
  }

  const data = await response.json()
  cachedToken = data.access_token
  const expiresInMs = Number(data.expires_in || 3600) * 1000
  tokenExpiresAt = Date.now() + Math.max(expiresInMs - TOKEN_REFRESH_BUFFER_MS, 60_000)

  return cachedToken
}

async function fetchHelixStream(broadcasterId, channelLogin, clientId, accessToken) {
  const query = broadcasterId
    ? `user_id=${encodeURIComponent(broadcasterId)}`
    : `user_login=${encodeURIComponent(channelLogin)}`

  return fetchWithTimeout(`${TWITCH_STREAMS_URL}?${query}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Client-Id': clientId,
    },
  })
}

async function queryViaHelix(clientId, clientSecret, broadcasterId, channelLogin) {
  let token = await getAppAccessToken(clientId, clientSecret)
  let streamResponse = await fetchHelixStream(broadcasterId, channelLogin, clientId, token)

  if (streamResponse.status === 401) {
    cachedToken = null
    tokenExpiresAt = 0
    token = await getAppAccessToken(clientId, clientSecret)
    streamResponse = await fetchHelixStream(broadcasterId, channelLogin, clientId, token)
  }

  if (!streamResponse.ok) {
    throw new Error(`helix_${streamResponse.status}`)
  }

  const payload = await streamResponse.json()
  const stream = Array.isArray(payload?.data) ? payload.data[0] : null

  if (!stream) {
    return {
      isLive: false,
      source: 'helix',
      configured: true,
      title: '',
      game: '',
      viewerCount: 0,
      startedAt: null,
    }
  }

  return {
    isLive: true,
    source: 'helix',
    configured: true,
    title: stream.title || '',
    game: stream.game_name || '',
    viewerCount: Number(stream.viewer_count) || 0,
    startedAt: stream.started_at || null,
  }
}

async function fetchText(url) {
  const res = await fetchWithTimeout(url, {
    headers: { Accept: 'text/plain' },
  })
  if (!res.ok) throw new Error(`fallback_${res.status}`)
  return (await res.text()).trim()
}

async function queryViaFallback(channelLogin, configured, helixError = null) {
  const encoded = encodeURIComponent(channelLogin)
  const uptimeText = await fetchText(`${DECAPI_BASE}/uptime/${encoded}`)

  const looksOffline =
    !uptimeText ||
    /offline/i.test(uptimeText) ||
    /not live/i.test(uptimeText) ||
    /user not found/i.test(uptimeText) ||
    /^error/i.test(uptimeText)

  if (looksOffline) {
    return {
      isLive: false,
      source: 'fallback',
      configured,
      ...(helixError ? { helixError } : {}),
      title: '',
      game: '',
      viewerCount: 0,
      startedAt: null,
    }
  }

  const [titleRes, gameRes, viewersRes] = await Promise.allSettled([
    fetchText(`${DECAPI_BASE}/title/${encoded}`),
    fetchText(`${DECAPI_BASE}/game/${encoded}`),
    fetchText(`${DECAPI_BASE}/viewercount/${encoded}`),
  ])

  const title = titleRes.status === 'fulfilled' && !/^error/i.test(titleRes.value) ? titleRes.value : ''
  const game = gameRes.status === 'fulfilled' && !/^error/i.test(gameRes.value) ? gameRes.value : ''
  const rawViewers = viewersRes.status === 'fulfilled' ? Number(viewersRes.value.replace(/[^\d]/g, '')) : 0
  const viewerCount = Number.isFinite(rawViewers) ? rawViewers : 0

  return {
    isLive: true,
    source: 'fallback',
    configured,
    ...(helixError ? { helixError } : {}),
    title,
    game,
    viewerCount,
    startedAt: null,
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  const clientId = (process.env.TWITCH_CLIENT_ID || process.env.VITE_CLIENT_ID || '').trim()
  const clientSecret = (process.env.TWITCH_CLIENT_SECRET || process.env.VITE_CLIENT_SECRET || '').trim()
  const broadcasterId = (process.env.TWITCH_BROADCASTER_ID || DEFAULT_BROADCASTER_ID).trim()
  const channelLogin = (process.env.TWITCH_CHANNEL_LOGIN || DEFAULT_CHANNEL_LOGIN).trim()
  const configured = Boolean(clientId && clientSecret)

  let helixError = null

  if (configured) {
    try {
      const result = await queryViaHelix(clientId, clientSecret, broadcasterId, channelLogin)
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=30')
      return res.status(200).json(result)
    } catch (err) {
      helixError = err instanceof Error ? err.message : 'helix_failed'
    }
  }

  try {
    const fallbackResult = await queryViaFallback(channelLogin, configured, helixError)
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=30')
    return res.status(200).json(fallbackResult)
  } catch {
    res.setHeader('Cache-Control', 'no-store')
    return res.status(200).json({
      isLive: false,
      source: 'error',
      configured,
      ...(helixError ? { helixError } : {}),
      title: '',
      game: '',
      viewerCount: 0,
      startedAt: null,
    })
  }
}
