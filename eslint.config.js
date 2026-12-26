import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import angularEslint from '@angular-eslint/eslint-plugin';

export default tseslint.config(
  {
    ignores: ['node_modules/**', 'dist/**', '.angular/**', 'coverage/**', 'src-legacy/**'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    files: ['src/**/*.ts'],
    plugins: { '@angular-eslint': angularEslint },
    languageOptions: {
      parserOptions: { project: ['tsconfig.json', 'tsconfig.app.json', 'tsconfig.spec.json'] },
    },
    rules: {
      ...angularEslint.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/prefer-for-of': 'warn',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@angular-eslint/component-selector': [
        'warn',
        { type: 'element', prefix: 'app', style: 'kebab-case' },
      ],
      '@angular-eslint/component-class-suffix': ['warn', { suffixes: ['Component'] }],
      '@angular-eslint/directive-class-suffix': ['warn', { suffixes: ['Directive'] }],
    },
  },
);
