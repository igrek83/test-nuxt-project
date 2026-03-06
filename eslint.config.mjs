import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt(
  {
    'files': ['**/*.js', '**/*.ts', '**/*.mjs', '**/*.vue'],
    'rules': {
      '@typescript-eslint/no-dynamic-delete': 'off',
      'max-len': [
        'error', {
          'code': 120,
          'ignoreComments': false
        }
      ],
      'quotes': ['error', 'single'],
      'semi': ['error', 'always'],
      'vue/html-indent': ['error', 2],
      'vue/max-attributes-per-line': [
        'error',
        {
          'singleline': {
            'max': 1
          },
          'multiline': {
            'max': 1
          }
        }
      ],
      'vue/no-duplicate-attributes': [
        'error',
        {
          'allowCoexistClass': false,
          'allowCoexistStyle': false
        }
      ],
      'vue/require-explicit-emits': 'off',
      'vue/no-v-html': 'off',
      'no-console': 'off',
      'no-unused-vars': 0,
    }
  }
);
