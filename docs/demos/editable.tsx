import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface ProfileValues {
  birthday?: string
  city?: string
}

interface FormValues {
  name?: string
  email?: string
  profile?: ProfileValues
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名', decorator: 'Editable' }),
  email: f.Input({ title: '邮箱', decorator: 'Editable' }),
  // 容器级编辑：点击标题后在 Popover 中编辑子字段
  profile: f.Object(
    {
      birthday: f.Input({ title: '生日', componentProps: { placeholder: 'YYYY-MM-DD' } }),
      city: f.Input({ title: '城市' }),
    },
    {
      title: '更多信息',
      component: 'EditablePopover',
    }
  ),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      pattern: 'editable',
      values: { name: 'Alice', email: 'alice@example.com', profile: { birthday: '1995-06-01', city: '杭州' } },
    })
  )

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ color: 'var(--vp-c-text-2, #666)' }}>点击字段进入编辑态，失焦后恢复为阅读态。</div>
        <Form form={form} layout="vertical">
          <SchemaField schema={schema} />
        </Form>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
