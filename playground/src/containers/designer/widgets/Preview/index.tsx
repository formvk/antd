import { Reset, SchemaForm, Submit } from '@formvk/antd'
import type { TreeNode } from '@formvk/designable-core'
import { observer } from '@formvk/designable-react'
import { createForm } from '@formvk/react'
import type { ISchema } from '@formvk/schema'
import { Alert } from 'antd'
import { useState } from 'react'

import { transformToSchema } from '../../transforms'
import { DesignerRuntimeProvider } from '../RuntimeForm'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

/**
 * 对齐 createSchemaOptions 的 defaultDecorator 语义：
 * 普通字段（非 void / object / array）有 title 且未显式声明 decorator 时补 FormItem；
 * decorator: null 表示显式关闭。仅运行态预览使用，导出的 schema 保持简洁。
 */
const withDefaultDecorator = (schema: ISchema): ISchema => {
  const next: ISchema = { ...schema }
  if (next.properties) {
    next.properties = Object.fromEntries(
      Object.entries(next.properties).map(([key, value]) => [key, withDefaultDecorator(value as ISchema)])
    )
  }
  if (next.items) {
    next.items = Array.isArray(next.items)
      ? next.items.map(item => withDefaultDecorator(item as ISchema))
      : withDefaultDecorator(next.items as ISchema)
  }
  if (
    next.type !== 'object' &&
    next.type !== 'array' &&
    next.type !== 'void' &&
    next.component !== undefined &&
    next.title !== undefined &&
    next.decorator === undefined
  ) {
    next.decorator = 'FormItem'
  }
  return next
}

/**
 * PREVIEW 视图：把设计器实时树转换为 FormVK ISchema，
 * 使用真实的 @formvk/antd SchemaForm 渲染。
 */
export const Preview = observer(({ tree }: { tree: TreeNode }) => {
  const [form] = useState(() => createForm())
  const [result, setResult] = useState<string>('')

  // observer 会追踪 serializeSync 内读取的 observable，树变更后自动重算
  const { form: formProps, schema } = transformToSchema(tree.serializeSync())
  const runtimeSchema = withDefaultDecorator(schema)
  const formSize =
    formProps.size === 'middle' ? 'default' : (formProps.size as 'small' | 'default' | 'large' | undefined)

  return (
    <DesignerRuntimeProvider>
      <div className="df-preview">
        <div className="df-preview-form">
          <SchemaForm
            form={form}
            schema={runtimeSchema}
            layout={(formProps.layout as 'vertical' | 'horizontal' | 'inline') ?? 'vertical'}
            size={formSize}
            colon={formProps.colon as boolean | undefined}
            labelCol={formProps.labelCol as { span?: number } | undefined}
            wrapperCol={formProps.wrapperCol as { span?: number } | undefined}
          >
            <div className="df-preview-actions">
              <Submit type="primary" onSubmit={(values: unknown) => setResult(JSON.stringify(values, null, 2))}>
                提交
              </Submit>
              <Reset>重置</Reset>
            </div>
          </SchemaForm>
        </div>
        {result ? (
          <Alert
            className="df-preview-result"
            type="success"
            showIcon
            message="表单提交值"
            description={<pre className="df-preview-json">{result}</pre>}
            closable
            onClose={() => setResult('')}
          />
        ) : null}
      </div>
    </DesignerRuntimeProvider>
  )
})
