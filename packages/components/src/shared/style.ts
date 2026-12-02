import type { CSSInterpolation } from '@ant-design/cssinjs'
import type { ComponentTokenMap } from 'antd/es/theme/interface'
import type { GenStyleFn, GetDefaultToken, GlobalToken, TokenWithCommonCls } from 'antd/es/theme/internal'
import { genStyleHooks } from 'antd/es/theme/internal'

import type { AllComponentTokens } from './component-token'

export type { TokenWithCommonCls }

export interface StyleInfo {
  hashId: string
  prefixCls: string
  rootPrefixCls: string
  iconPrefixCls: string
}

export type GenerateStyle<
  ComponentToken extends object = TokenWithCommonCls<GlobalToken & AllComponentTokens>,
  ReturnType = CSSInterpolation,
> = (token: ComponentToken, options?: StyleInfo) => ReturnType

// 直接复用 antd 装配好的 genStyleHooks：
// antd 已在内部把 genStyleUtils 与 useToken（含 CSS 变量 token map）、usePrefix、
// useCSP、reset/common 样式、unitless 白名单接通，这里只保留这一个内部入口，
// 避免自行维护同一套接线逻辑。类型签名与 genStyleHooks 保持一致。
export type GenStyleHook = <C extends keyof ComponentTokenMap>(
  component: C | [C, string],
  styleFn: GenStyleFn<C>,
  getDefaultToken?: GetDefaultToken<C>
) => (prefixCls: string, rootCls?: string) => readonly [string, string]

export const genStyleHook: GenStyleHook = genStyleHooks
