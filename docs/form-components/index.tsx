import { arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createSchemaOptions } from '@formvk/react'

// 应用级 schema 组件注册：所有 demo 共用同一份 options 与 fragment 工厂
export const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})
