import { computed, onMounted, onUnmounted, ref } from 'vue'
import { twitchConfig } from '../datos.js'

const POLL_INTERVAL_MS = 60_000
const REQUEST_TIMEOUT_MS = 8_000

const numberFormatter = new Intl.NumberFormat('es-AR')

export function useTwitchStatus() {
  const isLive = ref(false)
  const isLoading = ref(Boolean(twitchConfig.statusEndpoint))
  const streamTitle = ref('')
  const gameName = ref('')
  const viewerCount = ref(0)
  const hasEndpoint = Boolean(twitchConfig.statusEndpoint)

  let intervalId = null
  let activeController = null

  const formattedViewers = computed(() => {
    if (!viewerCount.value) return ''
    return `${numberFormatter.format(viewerCount.value)} viendo`
  })

  async function fetchStatus() {
    if (!twitchConfig.statusEndpoint) {
      isLoading.value = false
      return
    }

    if (activeController) {
      activeController.abort()
    }

    const controller = new AbortController()
    activeController = controller
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    try {
      const response = await fetch(twitchConfig.statusEndpoint, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
        signal: controller.signal,
      })

      const contentType = response.headers.get('content-type') || ''
      if (!response.ok || !contentType.includes('application/json')) {
        throw new Error(`Unexpected response: ${response.status}`)
      }

      const payload = await response.json()
      isLive.value = Boolean(payload?.isLive)
      streamTitle.value = typeof payload?.title === 'string' ? payload.title.trim() : ''
      gameName.value = typeof payload?.game === 'string' ? payload.game.trim() : ''
      viewerCount.value = Number.isFinite(Number(payload?.viewerCount))
        ? Number(payload.viewerCount)
        : 0

      if (import.meta.env.DEV) {
        console.info('[TwitchStatus]', payload)
      }
    } catch (error) {
      if (import.meta.env.DEV) {
        console.warn('[TwitchStatus] No se pudo consultar el estado:', error)
      }
      // Fallback silencioso a estado offline si el proxy no responde
      isLive.value = false
      streamTitle.value = ''
      gameName.value = ''
      viewerCount.value = 0
    } finally {
      window.clearTimeout(timeoutId)
      if (activeController === controller) {
        activeController = null
      }
      isLoading.value = false
    }
  }

  function handleVisibilityChange() {
    if (document.visibilityState === 'visible' && twitchConfig.statusEndpoint) {
      fetchStatus()
    }
  }

  onMounted(() => {
    if (!twitchConfig.statusEndpoint) return

    fetchStatus()
    intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchStatus()
      }
    }, POLL_INTERVAL_MS)

    document.addEventListener('visibilitychange', handleVisibilityChange)
  })

  onUnmounted(() => {
    if (intervalId) window.clearInterval(intervalId)
    if (activeController) activeController.abort()
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  })

  return {
    isLive,
    isLoading,
    streamTitle,
    gameName,
    viewerCount,
    formattedViewers,
    hasEndpoint,
  }
}
