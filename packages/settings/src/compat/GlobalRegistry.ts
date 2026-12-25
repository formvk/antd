import { Registry } from '@formvk/designable-core'

/**
 * beta.1 移除了模块级 GlobalRegistry，i18n 挂在每个 Engine 实例的
 * engine.registry 上。setters 蓝本中存在大量 render 期直接调用
 * GlobalRegistry.getDesignerMessage 的代码，无法全部改为 hook，
 * 因此这里提供同形兼容对象：
 *
 * - 模块加载时的 registerDesignerLocales 先写入本地兜底 Registry；
 * - 应用创建 Engine 后通过 bindGlobalRegistry 绑定引擎 Registry，
 *   TextWidget 等 designable-react 组件也能从同一 Registry 读到文案；
 * - 查询时优先引擎 Registry，未命中（返回 token 本身）再查本地兜底。
 */
type RegistryLike = Pick<Registry, 'getDesignerMessage' | 'registerDesignerLocales'>

const fallbackRegistry = new Registry()
let boundRegistry: RegistryLike | undefined

export const bindGlobalRegistry = (registry?: RegistryLike): void => {
  boundRegistry = registry
}

export const getGlobalRegistry = (): RegistryLike => {
  return boundRegistry ?? fallbackRegistry
}

export const GlobalRegistry: RegistryLike = {
  registerDesignerLocales(...packages: any[]) {
    fallbackRegistry.registerDesignerLocales(...packages)
    boundRegistry?.registerDesignerLocales(...packages)
  },
  getDesignerMessage(token: string, locales?: any) {
    if (boundRegistry) {
      const message = boundRegistry.getDesignerMessage(token, locales)
      if (message !== token && message !== undefined && message !== null) {
        return message
      }
    }
    return fallbackRegistry.getDesignerMessage(token, locales)
  },
}
