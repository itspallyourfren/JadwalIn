import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Register Service Worker for Cache-First offline asset performance on mobile
if (typeof window !== 'undefined' && 'serviceWorker' in navigator && !window.location.search.includes('disable_sw=1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((reg) => {
        // Successful registration
        if (import.meta.env.DEV) {
          console.log('[ServiceWorker] registered:', reg.scope)
        }
      })
      .catch((err) => {
        if (import.meta.env.DEV) {
          console.warn('[ServiceWorker] registration failed:', err)
        }
      })
  })
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
