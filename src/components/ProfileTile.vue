<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import profileImg from '../assets/img/profile.jpg'
import sunsetVideo from '../assets/img/background.webm'
import SocialIcon from './SocialIcon.vue'

defineProps({
  profile: {
    type: Object,
    required: true,
  },
})

const videoRef = ref(null)
const isPaused = ref(false)
let reducedMotionQuery = null

function syncMotionPreference(matches) {
  const video = videoRef.value
  if (!video) return
  if (matches) {
    video.pause()
    isPaused.value = true
  } else if (!isPaused.value) {
    video.play().catch(() => {
      isPaused.value = true
    })
  }
}

function handleReducedMotionChange(event) {
  syncMotionPreference(event.matches)
}

function toggleVideoPlayback() {
  const video = videoRef.value
  if (!video) return

  if (video.paused) {
    video
      .play()
      .then(() => {
        isPaused.value = false
      })
      .catch(() => {
        isPaused.value = true
      })
  } else {
    video.pause()
    isPaused.value = true
  }
}

onMounted(() => {
  reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotionPreference(reducedMotionQuery.matches)
  reducedMotionQuery.addEventListener('change', handleReducedMotionChange)
})

onUnmounted(() => {
  if (reducedMotionQuery) {
    reducedMotionQuery.removeEventListener('change', handleReducedMotionChange)
  }
})
</script>

<template>
  <section
    aria-labelledby="profile-heading"
    class="bento-card bento-enter relative flex flex-col overflow-hidden md:col-span-6 md:row-span-2"
    style="--enter-delay: 0ms"
  >
    <!-- Banner vivo con el atardecer de Shunoroi -->
    <div class="relative h-40 w-full overflow-hidden bg-[#2A1021] sm:h-44 md:h-[164px] lg:h-[172px]">
      <video
        ref="videoRef"
        :src="sunsetVideo"
        autoplay
        muted
        loop
        playsinline
        aria-hidden="true"
        tabindex="-1"
        class="h-full w-full scale-[1.34] object-cover object-center motion-reduce:scale-[1.34]"
      />
      <!-- Degradado inferior para fundir con la superficie obsidiana -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121016] via-[#121016]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121016]/30 via-transparent to-transparent"
      />

      <!-- Control accesible de pausa/reproducción para el loop ambiental -->
      <button
        type="button"
        class="focus-ring absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0A080C]/65 text-[#FAF6F7]/85 backdrop-blur-md transition-[background-color,border-color,color,transform] duration-200 hover:border-white/30 hover:bg-[#0A080C]/85 hover:text-white active:scale-95"
        :aria-label="isPaused ? 'Reproducir fondo animado' : 'Pausar fondo animado'"
        :aria-pressed="isPaused"
        :title="isPaused ? 'Reproducir fondo' : 'Pausar fondo'"
        @click="toggleVideoPlayback"
      >
        <SocialIcon :name="isPaused ? 'play' : 'pause'" class="h-4 w-4" />
      </button>
    </div>

    <!-- Zona de identidad: avatar superpuesto + tipografía limpia -->
    <div class="relative flex flex-1 flex-col justify-end px-5 pb-5 pt-2.5 sm:px-6 sm:pb-5">
      <div class="flex flex-col items-start gap-3.5 sm:flex-row sm:items-end sm:gap-4">
        <div
          class="-mt-14 shrink-0 rounded-[20px] bg-[#121016] p-1.5 shadow-[0_14px_32px_rgba(0,0,0,0.6)] ring-1 ring-white/15 sm:-mt-16"
        >
          <img
            :src="profileImg"
            alt="Retrato de Shunoroi"
            width="98"
            height="98"
            fetchpriority="high"
            decoding="async"
            class="h-20 w-20 rounded-[15px] object-cover sm:h-[98px] sm:w-[98px]"
          />
        </div>

        <div class="min-w-0 flex-1 pb-0.5">
          <h1
            id="profile-heading"
            translate="no"
            class="font-display text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-[#FAF6F7] sm:text-[1.95rem]"
          >
            {{ profile.name }}
          </h1>
          <p
            translate="no"
            class="mt-0.5 text-sm font-medium tracking-[-0.01em] text-[#B8A8B1]"
          >
            {{ profile.handle }}
          </p>
        </div>
      </div>

      <p class="mt-3 text-sm font-medium leading-snug text-[#E3D8DE] sm:text-[15px]">
        {{ profile.role }}
      </p>
      <p class="mt-1 text-[13px] leading-snug text-[#9C8E96] sm:text-sm">
        {{ profile.bio }}
      </p>
    </div>
  </section>
</template>
