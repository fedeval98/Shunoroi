export const profile = {
  name: 'Shunoroi',
  handle: '@shu_noroi',
  role: 'VTuber · Variedad & Charlas nocturnas',
  bio: 'Directos nocturnos, juegos indie y comunidad en español.',
  twitchChannel: 'shunoroi',
  twitchBroadcasterId: '802802564',
}

export const twitchConfig = {
  channelUrl: 'https://www.twitch.tv/shunoroi',
  clipsUrl: 'https://www.twitch.tv/shunoroi/clips?filter=clips&range=all',
  /**
   * URL de proxy seguro (p. ej. Cloudflare Worker) que devuelve:
   * { isLive: boolean, title?: string, game?: string, viewerCount?: number, startedAt?: string }
   * Nunca incluyas VITE_CLIENT_SECRET en el cliente.
   */
  statusEndpoint: import.meta.env.VITE_TWITCH_STATUS_URL || '',
  offlineMessage: 'Juegos indie, variedad y charlas con el chat cuando cae el sol.',
}

export const links = [
  {
    id: 'discord',
    nombre: 'Discord',
    subtitulo: 'Comunidad oficial · Unirse',
    url: 'https://discord.gg/WuxyzW8qVB',
    icon: 'discord',
    accent: 'discord',
  },
  {
    id: 'x',
    nombre: 'X / Twitter',
    subtitulo: '@shu_noroi · Avisos y clips',
    url: 'https://x.com/shu_noroi',
    icon: 'x',
    accent: 'x',
  },
  {
    id: 'tiktok',
    nombre: 'TikTok',
    subtitulo: '@shu.noroi · Clips y videos',
    url: 'https://www.tiktok.com/@shu.noroi',
    icon: 'tiktok',
    accent: 'tiktok',
  },
]

export const featured = {
  title: 'Clips Destacados',
  subtitle: 'Mejores momentos en Twitch',
  url: twitchConfig.clipsUrl,
}
