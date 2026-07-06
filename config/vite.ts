import type { ViteOptions } from 'nuxt/schema';
import viteCompression from 'vite-plugin-compression';

export const viteConfig: ViteOptions = {
  cacheDir: '.vite',

  plugins: [
    viteCompression({
      algorithm: 'gzip'
    }),

    viteCompression({
      algorithm: 'brotliCompress'
    })
  ],

  optimizeDeps: {
    exclude: ['class-validator'],
    include: [
      '@vue/devtools-core',
      '@vue/devtools-kit',
      'swiper/modules',
    ]
  },

  server: {
    watch: {
      ignored: ['**/node_modules/**', '**/.git/**']
    }
  },

  json: {
    stringify: true,
  },

  define: {
    __VUE_PROD_DEVTOOLS__: false,
    __VUE_OPTIONS_API__: true,
  },

  build: {
    target: 'esnext',
    assetsInlineLimit: 4096,
    manifest: true,
    cssMinify: true,
    minify: 'terser',
    reportCompressedSize: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: (id: string) => {
          const chunks = ['nuxt', 'vue'];
          if (id.includes('node_modules')) {
            for (const chunk of chunks) {
              if (id.includes(chunk)) {
                return chunk;
              }
            }
            return 'vendor';
          }
        },
      }
    },
    terserOptions: {
      compress: { drop_console: true, drop_debugger: true },
    }
  },

  css: {
    modules: {
      localsConvention: 'camelCase',
      generateScopedName: '[hash:base64:16]',
    },

    preprocessorOptions: {
      scss: {
        additionalData:
          '@use "@/assets/styles/_breakpoint-mixins.scss" as *;' +
          '@use "@/assets/styles/_mixins.scss" as *;'
      },
    },
  }
};
