import { Form, Placeholder, Text, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, observer, SchemaField } from '@formvk/react'
import { Switch } from 'antd'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface FormValues {
  name?: string
  role?: 'admin' | 'guest'
  company?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名' }),
  role: f.Select({
    title: '角色',
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
  company: f.Input({ title: '公司' }),
})

const Demo = observer(() => {
  const [form] = useState(() =>
    createForm<FormValues>({ pattern: 'readPretty', values: { name: 'Alice', role: 'admin', company: '' } })
  )

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="vertical" previewTextPlaceholder="—">
          <SchemaField schema={schema} />
        </Form>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Switch
            checked={form.readPretty}
            onChange={checked => {
              form.readPretty = checked
            }}
          />
          切换阅读态（空值展示 previewTextPlaceholder）
        </label>
        <div>
          占位符上下文：
          <Placeholder value="N/A">
            <Text value={undefined} />
          </Placeholder>
        </div>
      </div>
    </OptionsProvider>
  )
})

export default withDemoTheme(Demo)
