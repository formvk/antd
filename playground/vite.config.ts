import { resolve } from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const rootDir = import.meta.dirname
const settingsSrc = resolve(rootDir, '../packages/settings/src')
const pluginsSrc = resolve(rootDir, '../packages/plugins/src')

// 顶层 playground 开发/构建配置：以仓库根下的 playground/ 为站点根目录。
// workspace 包 @formvk/designable-antd-settings / @formvk/designable-antd-plugins 直接指向源码，
// 修改这两个包后热更新立即生效，无需先构建 dist。
export default defineConfig({
  root: rootDir,
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@formvk\/designable-antd-settings$/, replacement: resolve(settingsSrc, 'index.ts') },
      { find: /^@formvk\/designable-antd-plugins$/, replacement: resolve(pluginsSrc, 'index.ts') },
    ],
    dedupe: [
      'react',
      'react-dom',
      '@formvk/react',
      '@formvk/core',
      '@formvk/schema',
      '@formvk/reactive',
      '@formvk/reactive-react',
      '@formvk/shared',
      '@formvk/models',
    ],
  },
  server: {
    port: 5180,
    host: '127.0.0.1',
  },
  build: {
    outDir: resolve(rootDir, 'dist'),
    emptyOutDir: true,
  },
})
