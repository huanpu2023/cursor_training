import { fileURLToPath } from 'node:url';

import { includeIgnoreFile } from '@eslint/compat';
import eslintJs from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import eslintPluginReact from 'eslint-plugin-react';
import eslintPluginReactHooks from 'eslint-plugin-react-hooks';
import eslintPluginReactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import eslintTs from 'typescript-eslint';

export default defineConfig(
  globalIgnores(
    [
      // json
      '**/*.json',

      // markdown
      '**/*.md',
      '**/*.mdx',

      // workspace

      // yarn berry
      '.pnp.*',
      '.yarn/',
    ],
    'global/.eslintignore'
  ),
  includeIgnoreFile(fileURLToPath(new URL('.gitignore', import.meta.url)), 'global/.gitignore'),
  {
    name: 'global/options',
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.serviceworker,
      },
    },
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
    },
  },

  /**
   * @eslint/js
   */
  {
    name: 'eslint/recommended',
    ...eslintJs.configs.recommended,
  },

  /**
   * typescript-eslint
   */
  eslintTs.configs.recommendedTypeChecked,
  {
    name: 'typescript-eslint/options',
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    /**
     * disable type-checked rules for js files
     *
     * @see https://github.com/typescript-eslint/typescript-eslint/blob/main/docs/users/Shared_Configurations.mdx#disable-type-checked
     */
    files: ['**/*.?(c|m)js?(x)'],
    ...eslintTs.configs.disableTypeChecked,
  },

  /**
   * eslint-plugin-react
   */
  {
    name: 'react/recommended',
    ...eslintPluginReact.configs.flat.recommended,
  },
  {
    name: 'react/jsx-runtime',
    ...eslintPluginReact.configs.flat['jsx-runtime'],
  },
  {
    name: 'react/settings',
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  /**
   * eslint-plugin-react-hooks
   */
  eslintPluginReactHooks.configs['recommended-latest'],
  {
    name: 'react-hooks/rules',
    rules: {
      /**
       * @see https://github.com/facebook/react/tree/main/packages/eslint-plugin-react-hooks#advanced-configuration
       */
      'react-hooks/exhaustive-deps': ['warn', { additionalHooks: '' }],
    },
  },

  /**
   * eslint-plugin-react-refresh
   */
  eslintPluginReactRefresh.configs.vite,

  /**
   * eslint-config-prettier
   */
  {
    name: 'prettier',
    ...eslintConfigPrettier,
  }
);
