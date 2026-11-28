import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// PWA instalable: el manifest usa el color principal (Petróleo 500) y el fondo de la app (Neutrales 50).
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['logo/*.svg', 'iconos/favicon.ico', 'iconos/apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Sura',
        short_name: 'Sura',
        description: 'Pastoreo virtual para ganado vacuno',
        lang: 'es',
        start_url: '/',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#176274',
        background_color: '#F7F6F3',
        icons: [
          { src: 'iconos/pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'iconos/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'iconos/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'iconos/maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
})
