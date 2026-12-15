import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],

    // 内核包使用 import.meta.env，需要交由 Vite 转换而不是按原生 ESM 外部化
    server: {
      deps: {
        inline: [/@formvk\//],
      },
    },
    include: ['packages/*/src/**/__tests__/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      include: ['packages/components/src/**'],
      exclude: ['packages/components/src/__tests__/**', '**/*.d.ts'],
      reporter: ['text', 'html', 'json-summary'],
      reportsDirectory: 'coverage',
    },
  },
})
