import type { PropsWithChildren } from 'react'

import { OptionsProvider } from '../../../../forms'

/**
 * FormVK 组件注册表：统一复用 forms/components 的 createSchemaOptions
 * （已合并 @formvk/antd 全量组件与 BusinessTextField），默认装饰器 FormItem。
 * Preview 等运行态视图与 SettingsForm 设置面板均用本 Provider 包裹。
 */
export const DesignerRuntimeProvider = ({ children }: PropsWithChildren) => (
  <OptionsProvider>{children}</OptionsProvider>
)
