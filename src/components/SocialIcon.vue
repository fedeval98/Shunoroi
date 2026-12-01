<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
})

const iconName = computed(() => props.name.toLowerCase())
</script>

<template>
  <!-- Twitch -->
  <svg
    v-if="iconName === 'twitch'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M4.265 3 3 6.236v13.223h4.502V21l2.531.001 2.392-2.392h3.658l4.922-4.923V3H4.265Zm15.052 9.845-2.813 2.813h-4.502l-2.391 2.391v-2.391H5.813V4.688h13.504v8.157Zm-2.813-5.204h-1.688v4.922h1.688V7.641Zm-4.501 0h-1.688v4.922h1.688V7.641Z"
    />
  </svg>

  <!-- Discord -->
  <svg
    v-else-if="iconName === 'discord'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M19.54 4.86a18.2 18.2 0 0 0-4.49-1.39.07.07 0 0 0-.07.03c-.19.34-.41.79-.56 1.14a16.8 16.8 0 0 0-5.04 0c-.15-.36-.38-.8-.57-1.14a.07.07 0 0 0-.07-.03 18.14 18.14 0 0 0-4.49 1.39.06.06 0 0 0-.03.02C1.36 9.15.58 13.31.96 17.42a.08.08 0 0 0 .03.05 18.3 18.3 0 0 0 5.51 2.79.07.07 0 0 0 .08-.03c.42-.58.8-1.19 1.13-1.84a.07.07 0 0 0-.04-.1 12.04 12.04 0 0 1-1.72-.82.07.07 0 0 1-.01-.12c.12-.09.23-.18.34-.27a.07.07 0 0 1 .07-.01c3.61 1.65 7.51 1.65 11.08 0a.07.07 0 0 1 .07.01c.11.09.22.18.34.27a.07.07 0 0 1-.01.12c-.55.32-1.12.6-1.72.82a.07.07 0 0 0-.04.1c.33.65.71 1.26 1.13 1.84a.07.07 0 0 0 .08.03 18.25 18.25 0 0 0 5.52-2.79.07.07 0 0 0 .03-.05c.46-4.75-.77-8.88-3.26-12.54a.06.06 0 0 0-.02-.02ZM8.35 14.9c-1.08 0-1.97-.99-1.97-2.21s.87-2.21 1.97-2.21c1.11 0 1.99 1 1.97 2.21 0 1.22-.87 2.21-1.97 2.21Zm7.3 0c-1.08 0-1.97-.99-1.97-2.21s.87-2.21 1.97-2.21c1.11 0 1.99 1 1.97 2.21 0 1.22-.86 2.21-1.97 2.21Z"
    />
  </svg>

  <!-- X / Twitter -->
  <svg
    v-else-if="iconName === 'x'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"
    />
  </svg>

  <!-- TikTok -->
  <svg
    v-else-if="iconName === 'tiktok'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1Z"
    />
  </svg>

  <!-- YouTube -->
  <svg
    v-else-if="iconName === 'youtube'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z"
    />
  </svg>

  <!-- Arrow Up Right -->
  <svg
    v-else-if="iconName === 'arrow-up-right'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.85"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>

  <!-- Play -->
  <svg
    v-else-if="iconName === 'play'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8.25 5.65a1 1 0 0 1 1.52-.85l9.38 6.35a1 1 0 0 1 0 1.66l-9.38 6.35a1 1 0 0 1-1.52-.85V5.65Z" />
  </svg>

  <!-- Pause -->
  <svg
    v-else-if="iconName === 'pause'"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <rect x="6.5" y="5" width="4" height="14" rx="1.2" />
    <rect x="13.5" y="5" width="4" height="14" rx="1.2" />
  </svg>

  <!-- Share -->
  <svg
    v-else-if="iconName === 'share'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3v12" />
    <path d="m7 8 5-5 5 5" />
    <path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
  </svg>

  <!-- Check -->
  <svg
    v-else-if="iconName === 'check'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="m5 12.5 4.2 4.2L19 7" />
  </svg>
</template>
