import type { PropsWithChildren } from 'react'

import { OptionsProvider } from '../../../../forms'

/**
 * 预览/运行时 FormVK 组件注册表：统一复用 forms/components 的
 * createSchemaOptions（已合并 @formvk/antd 全量组件与 BusinessTextField），
 * 默认装饰器 FormItem。Preview 等运行态视图用本 Provider 包裹。
 */
export const DesignerRuntimeProvider = ({ children }: PropsWithChildren) => (
  <OptionsProvider>{children}</OptionsProvider>
)
