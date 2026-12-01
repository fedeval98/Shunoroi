/* eslint-env node */
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueDevTools from 'vite-plugin-vue-devtools'
import twitchStatusHandler from './api/twitch-status.js'

function localTwitchApiPlugin(env) {
  const attachMiddleware = (middlewares) => {
    middlewares.use('/api/twitch-status', async (req, res) => {
      for (const key of [
        'TWITCH_CLIENT_ID',
        'TWITCH_CLIENT_SECRET',
        'TWITCH_BROADCASTER_ID',
        'TWITCH_CHANNEL_LOGIN',
        'VITE_CLIENT_ID',
        'VITE_CLIENT_SECRET',
      ]) {
        if (env[key] && !process.env[key]) {
          process.env[key] = env[key]
        }
      }

      const vercelRes = {
        statusCode: 200,
        setHeader(name, value) {
          res.setHeader(name, value)
        },
        status(code) {
          this.statusCode = code
          res.statusCode = code
          return this
        },
        json(payload) {
          res.statusCode = this.statusCode
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify(payload))
          return this
        },
      }

      try {
        await twitchStatusHandler(req, vercelRes)
      } catch (error) {
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(
          JSON.stringify({
            isLive: false,
            error: error instanceof Error ? error.message : 'local_api_error',
          }),
        )
      }
    })
  }

  return {
    name: 'local-twitch-api',
    configureServer(server) {
      attachMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [vue(), VueDevTools(), localTwitchApiPlugin(env)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
