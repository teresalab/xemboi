import { defineConfig } from 'vitest/config';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'icon-192.png'],
      manifest: {
        name: 'Xem Bói', short_name: 'Xem Bói', lang: 'en',
        description: 'Fortune telling on your device. For entertainment.',
        theme_color: '#f8f4ea', background_color: '#f8f4ea', display: 'standalone', start_url: '/',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'], globIgnores: ['404.html'], navigateFallbackDenylist: [/^\/api\//, /\.\w+$/],
        // Pictures are large, so they are kept after the first view instead of being downloaded up front.
        runtimeCaching: [{ urlPattern: /\/art\/[\w/-]+\.webp$/, handler: 'StaleWhileRevalidate', options: { cacheName: 'art' } }] },
    }),
  ],
  build: { target: 'es2022', assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined) }, // the CSP allows fonts from our own origin only
  test: { include: ['tests/**/*.test.ts'], testTimeout: 30_000 },
});
