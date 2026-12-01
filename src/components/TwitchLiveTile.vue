<script setup>
import SocialIcon from './SocialIcon.vue'

defineProps({
  isLive: {
    type: Boolean,
    required: true,
  },
  isLoading: {
    type: Boolean,
    required: true,
  },
  streamTitle: {
    type: String,
    default: '',
  },
  gameName: {
    type: String,
    default: '',
  },
  formattedViewers: {
    type: String,
    default: '',
  },
  channelUrl: {
    type: String,
    required: true,
  },
  offlineMessage: {
    type: String,
    required: true,
  },
  channelHandle: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section
    aria-labelledby="twitch-status-heading"
    :class="[
      'bento-card bento-enter relative flex flex-col justify-between overflow-hidden p-5 sm:p-5 md:col-span-6',
      isLive ? 'bento-card--live' : '',
    ]"
    style="--enter-delay: 70ms"
  >
    <!-- Halo ambiental carmesí sutil cuando el canal está en directo -->
    <div
      v-if="isLive"
      aria-hidden="true"
      class="pointer-events-none absolute -right-12 -top-16 h-44 w-56 rounded-full bg-[#E84A73]/25 blur-3xl"
    />

    <h2 id="twitch-status-heading" class="sr-only">Estado de Twitch</h2>

    <!-- Barra superior: pill de estado + espectadores / canal -->
    <div
      class="relative z-10 flex flex-wrap items-center justify-between gap-3"
      aria-live="polite"
    >
      <span
        :class="[
          'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.08em] uppercase',
          isLive
            ? 'border-[#E84A73]/45 bg-[#E84A73]/15 text-[#FFB4C7]'
            : 'border-white/10 bg-white/[0.04] text-[#B8A8B1]',
        ]"
      >
        <span class="relative flex h-2 w-2" aria-hidden="true">
          <span
            v-if="isLive"
            class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5E87] opacity-75 motion-reduce:hidden"
          />
          <span
            :class="[
              'relative inline-flex h-2 w-2 rounded-full',
              isLive ? 'bg-[#FF5E87]' : 'bg-[#7A6F76]',
            ]"
          />
        </span>
        <span v-if="isLoading">Comprobando…</span>
        <span v-else-if="isLive">En directo</span>
        <span v-else>Offline</span>
      </span>

      <span
        v-if="isLive && formattedViewers"
        class="tabular-nums text-sm font-medium text-[#D6C6CE]"
      >
        {{ formattedViewers }}
      </span>
      <span
        v-else
        translate="no"
        class="text-xs font-medium tracking-wide text-[#8F828A]"
      >
        twitch.tv/{{ channelHandle }}
      </span>
    </div>

    <!-- Título del directo o descripción del canal -->
    <div class="relative z-10 my-3.5 min-w-0">
      <p
        v-if="isLive && streamTitle"
        class="line-clamp-2 text-[15px] font-medium leading-snug text-[#FAF6F7] sm:text-base"
      >
        {{ streamTitle }}
      </p>
      <p
        v-else
        class="line-clamp-2 text-[15px] leading-snug text-[#DDD2D8] sm:text-[15.5px]"
      >
        {{ offlineMessage }}
      </p>

      <p
        v-if="isLive && gameName"
        class="mt-1 truncate text-xs font-medium text-[#E88CA5]"
      >
        {{ gameName }}
      </p>
    </div>

    <!-- CTA principal blanco estilo Raycast / Framer -->
    <a
      :href="channelUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="focus-ring group relative z-10 inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-full bg-[#FAF6F7] px-5 text-sm font-semibold text-[#0B090D] transition-[background-color,transform] duration-200 hover:bg-[#FFE6EE] active:scale-[0.985]"
    >
      <SocialIcon name="twitch" class="h-[18px] w-[18px] shrink-0" />
      <span>{{ isLive ? 'Ver en Twitch' : 'Ir al canal de Twitch' }}</span>
      <SocialIcon
        name="arrow-up-right"
        class="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  </section>
</template>
