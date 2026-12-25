import { defineConfig } from 'oxlint'

export default defineConfig({
  plugins: ['react', 'typescript', 'import', 'oxc'],
  categories: {
    correctness: 'error',
    suspicious: 'warn',
    perf: 'warn',
  },
  env: {
    browser: true,
    es2022: true,
  },
  settings: {
    react: {
      jsxRuntime: 'automatic',
      version: '19',
    },
  },
  rules: {
    'react/jsx-key': 'error',
    'react/no-array-index-key': 'warn',
    'react/self-closing-comp': 'warn',
    'react/react-in-jsx-scope': 'off',
    'typescript/no-explicit-any': 'off',
    'typescript/consistent-type-imports': 'warn',
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
  overrides: [
    {
      // 这两个包由 pind react-settings-form / formily setters 全量移植，
      // 保留上游既有实现模式：Monaco 渲染期读写 ref、effect 内同步 props 到
      // state、按弹窗开关重建表单的历史 hooks 依赖写法。
      files: [
        'packages/designable-antd-settings/**/*.{ts,tsx}',
        'packages/designable-antd-formvk-setters/**/*.{ts,tsx}',
      ],
      rules: {
        'react/refs': 'off',
        'react/set-state-in-effect': 'off',
        'react-hooks/exhaustive-deps': 'off',
      },
    },
  ],
  ignorePatterns: ['dist/**', 'coverage/**', 'node_modules/**', '**/*.d.ts'],
})
