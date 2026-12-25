import type { Registry } from '@formvk/designable-core'

import { GlobalRegistry } from '../compat/GlobalRegistry'
import setterEn from '../locales-setters/en-US'
import setterKo from '../locales-setters/ko-KR'
import setterZh from '../locales-setters/zh-CN'
import baseEn from './en-US'
import baseKo from './ko-KR'
import baseZh from './zh-CN'

/**
 * settings 包文案 = 通用设置控件文案（原 designable-antd-settings/locales）
 * 与三个 FormVK 重型 Setter 文案（原 designable-antd-formvk-setters/locales）的深合并。
 *
 * beta.1 文案由 Engine 实例持有的 Registry 管理；应用创建 Engine 后调用
 * registerSettingsLocales(registry)。同时保留 registerFormvkSettersLocales
 * 与包内 fallback GlobalRegistry 的绑定，供脱离 Engine 的独立控件场景使用。
 */

const isPlainObject = (value: unknown): value is Record<string, any> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value)

const deepMerge = <T extends Record<string, any>>(base: T, extra: Record<string, any>): T => {
  const result: Record<string, any> = { ...base }
  for (const key of Object.keys(extra)) {
    const left = result[key]
    const right = extra[key]
    result[key] = isPlainObject(left) && isPlainObject(right) ? deepMerge(left, right) : right
  }
  return result as T
}

export const zhCN = deepMerge(baseZh as Record<string, any>, setterZh as Record<string, any>)
export const enUS = deepMerge(baseEn as Record<string, any>, setterEn as Record<string, any>)
export const koKR = deepMerge(baseKo as Record<string, any>, setterKo as Record<string, any>)

export const settingsLocales = [zhCN, enUS, koKR]

export const registerSettingsLocales = (registry?: Registry): void => {
  registry?.registerDesignerLocales(...(settingsLocales as any))
}

/** 仅注册三个 Setter 自己的文案（保留旧包 API 语义）。 */
export const formvkSetterLocales = [setterZh, setterEn, setterKo]

export const registerFormvkSettersLocales = (registry?: Registry): void => {
  GlobalRegistry.registerDesignerLocales(setterZh, setterEn, setterKo)
  registry?.registerDesignerLocales(...(formvkSetterLocales as any))
}

export { GlobalRegistry }
export { bindGlobalRegistry } from '../compat/GlobalRegistry'
