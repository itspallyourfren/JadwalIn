import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5174,
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor-react'
            }
            if (id.includes('framer-motion')) {
              return 'vendor-motion'
            }
            if (id.includes('lucide-react') || id.includes('driver.js') || id.includes('uisfx')) {
              return 'vendor-ui'
            }
            return 'vendor-core'
          }
          if (id.includes('storyDialogue.json') || id.includes('storyDialogueExpert.json')) {
            return 'game-story'
          }
          if (id.includes('karakter.json') || id.includes('tugasKarakter.json')) {
            return 'game-database'
          }
        },
      },
    },
  },
  // @ts-expect-error vitest options
  test: {
    globals: true,
    environment: 'node',
  },
})
