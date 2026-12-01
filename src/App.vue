<script setup>
import { featured, links, profile, twitchConfig } from './datos.js'
import { useTwitchStatus } from './composables/useTwitchStatus.js'
import ProfileTile from './components/ProfileTile.vue'
import TwitchLiveTile from './components/TwitchLiveTile.vue'
import SocialTile from './components/SocialTile.vue'
import ClipsTile from './components/ClipsTile.vue'
import ShareFooter from './components/ShareFooter.vue'

const { isLive, isLoading, streamTitle, gameName, formattedViewers } = useTwitchStatus()
</script>

<template>
  <div class="hub-canvas relative flex min-h-dvh flex-col justify-center overflow-x-hidden px-4 py-5 sm:px-6 sm:py-6">
    <a href="#contenido-principal" class="skip-link">
      Saltar al contenido principal
    </a>

    <!-- Luz ambiental superior inspirada en el atardecer carmesí -->
    <div aria-hidden="true" class="ambient-glow pointer-events-none fixed inset-0" />

    <main
      id="contenido-principal"
      class="relative z-10 mx-auto w-full max-w-[980px]"
    >
      <div class="grid grid-cols-1 gap-3.5 md:grid-cols-12 md:auto-rows-[minmax(0,auto)]">
        <ProfileTile :profile="profile" />

        <TwitchLiveTile
          :is-live="isLive"
          :is-loading="isLoading"
          :stream-title="streamTitle"
          :game-name="gameName"
          :formatted-viewers="formattedViewers"
          :channel-url="twitchConfig.channelUrl"
          :offline-message="twitchConfig.offlineMessage"
          :channel-handle="profile.twitchChannel"
        />

        <ClipsTile :featured="featured" />

        <div
          class="grid grid-cols-1 gap-3.5 sm:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] md:col-span-12"
        >
          <SocialTile
            v-for="(link, index) in links"
            :key="link.id"
            :link="link"
            :delay-ms="170 + index * 45"
          />
        </div>
      </div>

      <ShareFooter :profile-name="profile.name" />
    </main>
  </div>
</template>
