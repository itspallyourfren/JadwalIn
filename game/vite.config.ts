import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

function readGitBranch(): string {
  try {
    const headPath = path.resolve(rootDir, '../.git/HEAD')
    const headContent = fs.readFileSync(headPath, 'utf-8').trim()
    if (headContent.startsWith('ref: refs/heads/')) {
      return headContent.replace('ref: refs/heads/', '').trim()
    }
  } catch {
    // fallback below
  }
  return process.env.CF_PAGES_BRANCH || 'main'
}

function readPackageVersion(): string {
  try {
    const pkgPath = path.resolve(rootDir, './package.json')
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8')) as { version?: string }
    return pkg.version || '2.1.1'
  } catch {
    return '2.1.1'
  }
}

// https://vite.dev/config/
export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(readPackageVersion()),
    __GIT_BRANCH__: JSON.stringify(readGitBranch()),
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'jadwalin-live-git-branch',
      configureServer(server) {
        server.middlewares.use('/__git_meta', (_req, res) => {
          res.setHeader('Content-Type', 'application/json')
          res.setHeader('Cache-Control', 'no-store')
          res.end(
            JSON.stringify({
              version: readPackageVersion(),
              branch: readGitBranch(),
            })
          )
        })
      },
    },
  ],
  server: {
    port: 5174,
  },
  build: {
    chunkSizeWarningLimit: 1200,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (dep) =>
            !dep.includes('game-locales-') &&
            !dep.includes('game-locale-') &&
            !dep.includes('game-story')
        ),
    },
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
          if (id.includes('src/data/locales/warta_') || id.includes('src/data/locales/guidebook_')) {
            return 'game-locales-bulletin'
          }
          if (id.includes('src/data/locales/ui_en_slang') || id.includes('src/data/locales/data_en_slang')) {
            return 'game-locale-en-slang'
          }
          if (
            id.includes('src/data/locales/ui_en') ||
            id.includes('src/data/locales/data_en') ||
            id.includes('src/data/locales/real_world_en')
          ) {
            return 'game-locale-en'
          }
          if (
            id.includes('src/data/locales/ui_zh') ||
            id.includes('src/data/locales/data_zh') ||
            id.includes('src/data/locales/real_world_zh')
          ) {
            return 'game-locale-zh'
          }
          if (
            id.includes('src/data/locales/ui_ja') ||
            id.includes('src/data/locales/data_ja') ||
            id.includes('src/data/locales/real_world_ja')
          ) {
            return 'game-locale-ja'
          }
          if (
            id.includes('src/data/locales/ui_es_mx') ||
            id.includes('src/data/locales/data_es_mx') ||
            id.includes('src/data/locales/real_world_es')
          ) {
            return 'game-locale-es-mx'
          }
          if (
            id.includes('karakter.json') ||
            id.includes('tugas_karakter.json') ||
            id.includes('teknik.json') ||
            id.includes('teknik_realita.json') ||
            id.includes('achievements.json') ||
            id.includes('event_kampus.json') ||
            id.includes('istirahat.json')
          ) {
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
    setupFiles: ['./src/engine/i18nTestSetup.ts'],
  },
})
