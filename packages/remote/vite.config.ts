import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: env.VITE_BASE_URL || '/',
    plugins: [
      vue(),
      federation({
        name: 'remote',
        filename: 'remoteEntry.js',
        exposes: {
          './ProductCard': './src/components/ProductCard.vue',
          './UserBadge': './src/components/UserBadge.vue',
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
