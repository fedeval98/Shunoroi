<script setup>
import SocialIcon from './SocialIcon.vue'

defineProps({
  link: {
    type: Object,
    required: true,
  },
  delayMs: {
    type: Number,
    default: 120,
  },
})

const accentGlowClass = {
  discord: 'from-[#5865F2]/20 via-transparent to-transparent',
  x: 'from-white/12 via-transparent to-transparent',
  tiktok: 'from-[#FF2C55]/20 via-[#25F4EE]/6 to-transparent',
  youtube: 'from-[#FF3B5C]/20 via-transparent to-transparent',
}
</script>

<template>
  <a
    :href="link.url"
    target="_blank"
    rel="noopener noreferrer"
    class="bento-card bento-card--interactive bento-enter focus-ring group relative flex min-h-[126px] flex-col justify-between overflow-hidden p-4 sm:p-5"
    :style="{ '--enter-delay': `${delayMs}ms` }"
  >
    <!-- Resplandor sutil al pasar el puntero -->
    <div
      aria-hidden="true"
      :class="[
        'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100',
        accentGlowClass[link.accent?.toLowerCase()] || 'from-[#E84A73]/18 via-transparent to-transparent',
      ]"
    />

    <div class="relative z-10 flex items-start justify-between gap-3">
      <span
        class="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#EAE2E6] transition-[background-color,border-color,color] duration-200 group-hover:border-white/20 group-hover:bg-white/[0.09] group-hover:text-white"
      >
        <SocialIcon :name="link.icon" class="h-[18px] w-[18px]" />
      </span>

      <SocialIcon
        name="arrow-up-right"
        class="h-[18px] w-[18px] shrink-0 text-[#847880] transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FAF6F7]"
      />
    </div>

    <div class="relative z-10 mt-4 min-w-0">
      <h2
        translate="no"
        class="font-display text-[17px] font-semibold leading-tight tracking-[-0.02em] text-[#FAF6F7]"
      >
        {{ link.nombre }}
      </h2>
      <p class="mt-1 line-clamp-2 text-xs font-medium leading-snug text-[#9D9098] transition-colors duration-200 group-hover:text-[#C5B8C0]">
        {{ link.subtitulo }}
      </p>
    </div>
  </a>
</template>
