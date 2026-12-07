import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Generated output, never source.
  globalIgnores(['dist', '.next']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      // Note: eslint-plugin-react-refresh's only-export-components rule is
      // aimed at Vite's dev server and flags Next.js data-fetching exports
      // (getStaticProps/getStaticPaths) as non-component exports, so it is not
      // applied here.
    ],
    plugins: { react },
    languageOptions: {
      ecmaVersion: 2020,
      // Next.js inlines process.env in the browser bundle, so both sets apply.
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      // Core no-unused-vars does not treat JSX usage as a reference.
      'react/jsx-uses-vars': 'error',
    },
  },
])
