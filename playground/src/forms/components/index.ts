import {
  arrayComponents as antdArrayComponents,
  fieldComponents as antdFieldComponents,
  voidComponents as antdVoidComponents,
} from '@formvk/antd'
import { createSchemaOptions } from '@formvk/react'

import { BusinessTextField } from './BusinessTextField'

export { BusinessTextField } from './BusinessTextField'
export type { BusinessTextFieldProps } from './BusinessTextField'

/**
 * 统一表单组件注册表（platform forms/components 约定）：
 * 合并 @formvk/antd 全量字段 / 虚空 / 数组组件与本项目业务字段，
 * 统一默认装饰器 FormItem。OptionsProvider 在 App 顶层注入一次，运行态表单与设置面板共享；
 * f 同时用于运行态表单、初始示例与物料设置 schema 的 DSL 声明，设置面板控件通过 component 引用直接使用。
 */
export const {
  OptionsProvider,
  fragment,
  fragment: f,
} = createSchemaOptions({
  components: {
    ...antdFieldComponents,
    BusinessTextField,
  },
  voidComponents: {
    ...antdVoidComponents,
  },
  arrayComponents: {
    ...antdArrayComponents,
  },
  defaultDecorator: 'FormItem',
})
