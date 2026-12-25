import type { Registry } from '@formvk/designable-core'

import { GlobalRegistry } from '../compat/GlobalRegistry'
import enUS from './en-US'
import koKR from './ko-KR'
import zhCN from './zh-CN'

export const formvkSetterLocales = [zhCN, enUS, koKR]

/**
 * 蓝本在模块加载时写入全局 GlobalRegistry；beta.1 的文案由 Engine 实例的
 * Registry 持有，因此应用创建 Engine 后需调用本函数绑定真实 registry。
 * 同时保留对包内 fallback GlobalRegistry 的写入，供脱离 Engine 的独立场景使用。
 */
export const registerFormvkSettersLocales = (registry?: Registry): void => {
  GlobalRegistry.registerDesignerLocales(zhCN, enUS, koKR)
  registry?.registerDesignerLocales(...(formvkSetterLocales as any))
}

// 保留导入即注册的历史行为。
registerFormvkSettersLocales()

export { enUS, koKR, zhCN }
