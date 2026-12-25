import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import type { Plugin } from 'vite'

interface PackageJson {
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
}

/**
 * 库构建 external 插件：读取 package.json 的 dependencies + peerDependencies 作为外部依赖，
 * 同时匹配包名与子路径（如 react/jsx-runtime、@formvk/antd/components）。
 *
 * 默认读取当前工作目录（包同级）的 package.json，也支持传入 package.json 路径。
 */
export function externalizeDepsPlugin(packageJsonPath?: string): Plugin {
  const resolvedPath = resolve(packageJsonPath ?? resolve(process.cwd(), 'package.json'))
  return {
    name: 'formvk:externalize-deps',
    enforce: 'pre',
    config() {
      const packageJson = JSON.parse(readFileSync(resolvedPath, 'utf8')) as PackageJson
      const externalPackages = [
        ...Object.keys(packageJson.dependencies ?? {}),
        ...Object.keys(packageJson.peerDependencies ?? {}),
      ]
      const external = (id: string): boolean => externalPackages.some(name => id === name || id.startsWith(`${name}/`))
      return {
        build: {
          rollupOptions: {
            external,
          },
        },
      }
    },
  }
}

export default externalizeDepsPlugin
