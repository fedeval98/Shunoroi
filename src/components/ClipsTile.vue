<script setup>
import SocialIcon from './SocialIcon.vue'

defineProps({
  featured: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <a
    :href="featured.url"
    target="_blank"
    rel="noopener noreferrer"
    class="bento-card bento-card--interactive bento-enter focus-ring group relative flex min-h-[114px] items-center justify-between gap-4 overflow-hidden p-4 sm:p-5 md:col-span-6"
    style="--enter-delay: 120ms"
  >
    <!-- Fondo visual atmosférico inspirado en el atardecer de Shunoroi -->
    <div
      aria-hidden="true"
      class="clips-backdrop pointer-events-none absolute inset-2 rounded-[14px] transition-transform duration-300 group-hover:scale-[1.02]"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-2 rounded-[14px] bg-gradient-to-r from-[#120C14]/92 via-[#1A0D18]/70 to-[#2B1022]/35"
    />

    <div class="relative z-10 min-w-0 pl-1.5">
      <h2
        class="font-display text-[17px] font-semibold leading-tight tracking-[-0.02em] text-[#FAF6F7]"
      >
        {{ featured.title }}
      </h2>
      <p class="mt-1 text-[13.5px] text-[#D6C0CB]">
        {{ featured.subtitle }}
      </p>
    </div>

    <span
      class="relative z-10 mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-[#0D0910]/65 text-[#FAF6F7] backdrop-blur-md transition-[background-color,border-color,transform] duration-200 group-hover:scale-105 group-hover:border-white/40 group-hover:bg-[#E84A73]/80"
    >
      <SocialIcon name="play" class="ml-0.5 h-[18px] w-[18px]" />
    </span>
  </a>
</template>

<style scoped>
.clips-backdrop {
  background:
    radial-gradient(circle at 82% 72%, rgba(255, 206, 218, 0.55) 0%, rgba(232, 74, 115, 0.42) 26%, transparent 62%),
    linear-gradient(125deg, #271022 0%, #5e1d43 48%, #a63460 80%, #df6b88 100%);
  opacity: 0.9;
}
</style>
