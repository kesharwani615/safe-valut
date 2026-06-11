import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { ESLintUtils } from '@typescript-eslint/utils';

export default ESLintUtils.defineConfig({
  ignores: ['dist'],
  overrides: [
    {
      files: ['**/*.{ts,tsx}'],
      extends: [
        js.configs.recommended,
        'plugin:@typescript-eslint/recommended',
      ],
      languageOptions: {
        ecmaVersion: 2020,
        globals: {
          ...globals.browser,
          ...globals.node, // ✅ Add Node.js globals (e.g., process)
        },
        parser: '@typescript-eslint/parser',
        parserOptions: {
          sourceType: 'module',
          project: './tsconfig.json',
        },
      },
      plugins: {
        'react-hooks': reactHooks,
        'react-refresh': reactRefresh,
        '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
      },
      rules: {
        ...reactHooks.configs.recommended.rules,
        'react-refresh/only-export-components': [
          'warn',
          { allowConstantExport: true },
        ],
        '@typescript-eslint/no-unused-vars': 'warn',
        '@typescript-eslint/no-explicit-any': 'warn',
      },
    },
  ],
});
