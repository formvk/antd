import { Form, FormButtonGroup, Reset, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, observer, SchemaField } from '@formvk/react'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

type Align = 'left' | 'center' | 'right'

interface FormValues {
  align: Align
  name?: string
  email?: string
}

const schema = createSchema<FormValues>({
  // 顶部配置字段，直接消费表单数据驱动按钮组对齐
  align: f.Segmented({
    title: 'align',
    enum: [
      { label: 'left', value: 'left' },
      { label: 'center', value: 'center' },
      { label: 'right', value: 'right' },
    ],
  }),
  name: f.Input({ title: '姓名' }),
  email: f.Input({ title: '邮箱' }),
})

const Demo = observer(() => {
  const [form] = useState(() => createForm<FormValues>({ values: { align: 'left' } }))

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 24 }}>
        <Form form={form}>
          <SchemaField schema={schema} />
          {/* gutter 控制按钮间距 */}
          <FormButtonGroup align={form.values.align} gutter={16}>
            <Submit>提交</Submit>
            <Reset>重置</Reset>
          </FormButtonGroup>
          {/* FormItem 内部自带 Space，适合放置多个操作项 */}
          <FormButtonGroup.FormItem gutter={12}>
            <Submit>保存</Submit>
            <Reset>取消</Reset>
          </FormButtonGroup.FormItem>
        </Form>

        <div>
          <div style={{ marginBottom: 8 }}>FormButtonGroup.Sticky：滚动时吸附在底部</div>
          <div
            style={{
              height: 180,
              overflow: 'auto',
              border: '1px solid var(--vp-c-border, #d9d9d9)',
              borderRadius: 8,
              padding: 12,
            }}
          >
            <div style={{ height: 400 }}>
              <Form form={form}>
                <SchemaField schema={schema} />
                <FormButtonGroup.Sticky align="right">
                  <Submit>提交</Submit>
                  <Reset>重置</Reset>
                </FormButtonGroup.Sticky>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </OptionsProvider>
  )
})

export default withDemoTheme(Demo)
