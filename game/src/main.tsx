import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { getActiveLocale, preloadLocaleBundle } from './engine/i18n'
import { preloadStoryLocale } from './engine/storyTranslationHelper'

// Register Service Worker for Cache-First offline asset performance on mobile (production only)
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.DEV || window.location.search.includes('disable_sw=1')) {
    // In dev mode, unregister any active service worker and bust caches to prevent stale script caching
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      for (const registration of registrations) {
        registration.unregister()
      }
    })
    if ('caches' in window) {
      caches.keys().then((keys) => {
        for (const key of keys) {
          caches.delete(key)
        }
      })
    }
  } else {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .catch((err) => {
          console.warn('[ServiceWorker] registration failed:', err)
        })
    })
  }
}

async function bootstrap() {
  const activeLocale = getActiveLocale()
  if (activeLocale !== 'id') {
    await Promise.all([preloadLocaleBundle(activeLocale), preloadStoryLocale(activeLocale)])
  }
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}

void bootstrap()
