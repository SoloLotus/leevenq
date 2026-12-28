/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';
import { seoPlugin } from './build/seo.ts';

// `BASE_PATH` lets the same build work on a custom domain ("/"),
// on GitHub Pages ("/repo-name/") or from any sub-folder ("./").
const base = process.env.BASE_PATH ?? '/';

export default defineConfig(({ isSsrBuild }) => ({
  base,
  // При относительном base ('./') SSR‑сборка подставляет в BASE_URL «/», и в готовом HTML
  // пути к фото ведут в корень домена. Поэтому передаём своё значение в обе сборки.
  define: {
    'import.meta.env.APP_BASE': JSON.stringify(base),
    'import.meta.env.BUILD_YEAR': JSON.stringify(new Date().getFullYear()),
  },
  plugins: [react(), tailwindcss(), seoPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    cssMinify: true,
    // Шрифты не вшиваем в HTML даже маленькие: пусть качаются только при необходимости.
    assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            // Keep the vendor runtime in its own long-cacheable chunk.
            manualChunks(id) {
              if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) {
                return 'react';
              }
              return undefined;
            },
          },
        },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'build/**/*.test.ts'],
    css: false,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/test/**', 'src/main.tsx', 'src/vite-env.d.ts'],
      reporter: ['text', 'html'],
    },
  },
}));
