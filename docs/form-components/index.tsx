import { arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createSchemaOptions } from '@formvk/react'
import type { FC, PropsWithChildren } from 'react'

// 应用级 schema 组件注册：所有 demo 共用同一份 options 与 fragment 工厂
export const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

/** Demo 统一的结果输出区域，避免各示例重复维护同一段 pre 样式 */
export const DemoOutput: FC<PropsWithChildren> = props => (
  <pre
    style={{
      margin: 0,
      padding: 12,
      borderRadius: 8,
      background: 'var(--vp-c-bg-soft, #f5f5f5)',
      fontSize: 13,
      whiteSpace: 'pre-wrap',
      overflow: 'auto',
    }}
  >
    {props.children}
  </pre>
)
