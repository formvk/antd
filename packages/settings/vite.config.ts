import { resolve } from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

import { externalizeDepsPlugin } from '../../scripts/vite-plugin-external.ts'

const rootDir = import.meta.dirname

// 新 settings 包：样式全部运行时 cssinjs 注入，不产出/抽取 CSS 文件。
export default defineConfig({
  plugins: [
    externalizeDepsPlugin(),
    react(),
    dts({
      tsconfigPath: './tsconfig.build.json',
      entryRoot: 'src',
      bundleTypes: true,
    }),
  ],
  build: {
    target: 'es2022',
    sourcemap: true,
    minify: false,
    lib: {
      entry: resolve(rootDir, 'src/index.ts'),
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      output: {
        preserveModules: false,
      },
    },
  },
})
