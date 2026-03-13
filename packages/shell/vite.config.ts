import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const remoteUrl = env.VITE_REMOTE_URL || 'http://localhost:3001'

  return {
    base: env.VITE_BASE_URL || '/',
    plugins: [
      vue(),
      federation({
        name: 'shell',
        remotes: {
          remote: `${remoteUrl}/assets/remoteEntry.js`,
        },
        shared: ['vue'],
      }),
    ],
    build: {
      target: 'esnext',
      minify: false,
      cssCodeSplit: false,
    },
  }
})
