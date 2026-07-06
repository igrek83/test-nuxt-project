import type { NuxtAppConfig } from 'nuxt/schema';

export const headConfig: NuxtAppConfig['head'] = {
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
};
