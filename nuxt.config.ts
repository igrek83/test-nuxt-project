import { fileURLToPath } from 'url';

export default defineNuxtConfig({
  devServer: {
    port: 3030,
  },

  devtools: {
    enabled: true,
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
    inlineStyles: false,
  },

  vite: {
    optimizeDeps: {
      exclude: ['class-validator'],
    },

    json: {
      stringify: true,
    },

    build: {
      assetsInlineLimit: 4096,
      manifest: true,
      cssMinify: true,
      minify: 'terser',
      reportCompressedSize: true,
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: (id: string) => {
            const chunks = ['nuxt', 'vue','vue-router'];
            if (id.includes('node_modules')) {
              for (const chunk of chunks) {
                if (id.includes(chunk)) {
                  return chunk;
                }
              }
            }
          },
        },
      },
    },

    css: {
      modules: {
        localsConvention: 'camelCase',
        generateScopedName: '[hash:base64:16]',
      },

      preprocessorOptions: {
        scss: {
          additionalData:
            '@use "@/assets/styles/_variables.scss" as *; ' +
            '@use "@/assets/styles/_mixins.scss" as *;'
        },
      },
    },
  },

  app: {
    rootId: 'root',
    head: {
      htmlAttrs: {
        lang: 'ru',
      },
      title: 'test-nuxt-project',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width' },
        { 'http-equiv': 'Cache-Control', content: 'no-store' },
        { name: 'description', content: 'test-nuxt-project'
        }
      ],
      link: [],
      script: [],
    },
  },

  compatibilityDate: '2025-07-15',
});
