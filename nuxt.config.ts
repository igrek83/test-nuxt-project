import { fileURLToPath } from 'url';
import { viteConfig } from './config/vite';
import { headConfig } from './config/head';

const isDev: boolean = process.env.NODE_ENV !== 'production';

export default defineNuxtConfig({
  devServer: {
    port: 3030,
  },

  devtools: {
    enabled: isDev,
  },

  $production: {
    nitro: {
      minify: true,
      compressPublicAssets: {
        brotli: true,
      }
    },
  },

  alias: {
    styles: fileURLToPath(new URL('./app/assets/styles', import.meta.url)),
    types: fileURLToPath(new URL('./app/types', import.meta.url)),
  },

  modules: [
    '@nuxt/eslint',
  ],

  plugins: [
    {
      src: '~/plugins/directives/click-outside.ts',
    }
  ],

  features: {
    inlineStyles: true,
  },

  vite: viteConfig,

  app: {
    rootId: 'root',
    head: headConfig,
  },

  runtimeConfig: {
    public: {
      backendUrl: process.env.NUXT_PUBLIC_BACKEND_URL ?? '/',
    }
  },

  compatibilityDate: '2025-07-15',
});
