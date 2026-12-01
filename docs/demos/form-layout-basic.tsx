import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, observer, SchemaField } from '@formvk/react'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

type Layout = 'horizontal' | 'vertical' | 'inline'

const layouts: { label: string; value: Layout }[] = [
  { label: 'horizontal', value: 'horizontal' },
  { label: 'vertical', value: 'vertical' },
  { label: 'inline', value: 'inline' },
]

interface FormValues {
  layout: Layout
  username?: string
  role?: 'admin' | 'guest'
  remark?: string
}

const schema = createSchema<FormValues>({
  // 顶部配置字段，直接消费表单数据驱动表单布局
  layout: f.Segmented({
    title: 'layout',
    enum: layouts,
  }),
  username: f.Input({ title: '用户名', required: true }),
  role: f.Select({
    title: '角色',
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
  remark: f.Input({ title: '备注' }),
})

const Demo = observer(() => {
  const [form] = useState(() => createForm<FormValues>({ values: { layout: 'horizontal' } }))

  return (
    <OptionsProvider>
      <Form form={form} layout={form.values.layout}>
        <SchemaField schema={schema} />
      </Form>
    </OptionsProvider>
  )
})

export default withDemoTheme(Demo)
