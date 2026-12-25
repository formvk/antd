import { resolve } from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

import { externalizeDepsPlugin } from '../../scripts/vite-plugin-external.ts'

const rootDir = import.meta.dirname

// plugins 包：单入口 ESM 产物，依赖 sideEffects:false 与纯声明实现按需 tree-shake。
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
