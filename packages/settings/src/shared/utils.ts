/**
 * 蓝本依赖 @pind/designable-shared 中的两个小工具，
 * 而当前 @formvk/designable-shared@0.1.0-beta.1 仅包含几何/DOM 工具，
 * 因此在包内提供等价的最小实现。
 */
export const isStr = (val: unknown): val is string => typeof val === 'string'

export const globalThisPolyfill: any =
  typeof globalThis !== 'undefined'
    ? globalThis
    : typeof window !== 'undefined'
      ? window
      : // eslint-disable-next-line no-new-func
        Function('return this')()

/** 蓝本从 @formily/shared 引入的 camelCase 的最小等价实现 */
export const camelCase = (input: string): string =>
  String(input)
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr: string) => chr.toUpperCase())
    .replace(/^[A-Z]/, chr => chr.toLowerCase())

/** 无外部依赖的唯一 id（替代蓝本使用的 designable-shared.uid） */
export const uid = (prefix = ''): string =>
  `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`
