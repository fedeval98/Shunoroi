<script setup>
import { ref } from 'vue'
import SocialIcon from './SocialIcon.vue'

const props = defineProps({
  profileName: {
    type: String,
    required: true,
  },
})

const copied = ref(false)
let resetTimer = null
const currentYear = new Date().getFullYear()

async function shareProfile() {
  const shareUrl = window.location.href

  if (navigator.share) {
    try {
      await navigator.share({
        title: `${props.profileName} | Redes y Directos`,
        url: shareUrl,
      })
      return
    } catch {
      // Si el usuario cancela el sheet nativo, no mostramos error
      return
    }
  }

  try {
    await navigator.clipboard.writeText(shareUrl)
    copied.value = true
    if (resetTimer) window.clearTimeout(resetTimer)
    resetTimer = window.setTimeout(() => {
      copied.value = false
    }, 2400)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <footer
    class="bento-enter mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#847880]"
    style="--enter-delay: 300ms"
  >
    <p>
      © {{ currentYear }} <span translate="no" class="text-[#B8A8B1]">{{ profileName }}</span>
    </p>

    <button
      type="button"
      class="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#C8BAC2] transition-[background-color,border-color,color] duration-200 hover:border-white/20 hover:bg-white/[0.07] hover:text-white active:scale-[0.98]"
      @click="shareProfile"
    >
      <SocialIcon :name="copied ? 'check' : 'share'" class="h-3.5 w-3.5" />
      <span aria-live="polite">{{ copied ? 'Enlace copiado' : 'Compartir perfil' }}</span>
    </button>
  </footer>
</template>
