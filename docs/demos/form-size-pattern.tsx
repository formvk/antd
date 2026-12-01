import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { Radio, Space } from 'antd'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface FormValues {
  username?: string
  role?: 'admin' | 'guest'
  enabled?: boolean
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名' }),
  role: f.Select({
    title: '角色',
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
  enabled: f.Switch({ title: '启用' }),
})

const sizeOptions = [
  { label: 'small', value: 'small' },
  { label: 'default', value: 'default' },
  { label: 'large', value: 'large' },
]

const modeOptions = [
  { label: 'editable', value: 'editable' },
  { label: 'disabled', value: 'disabled' },
  { label: 'readPretty', value: 'readPretty' },
]

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: { username: 'Alice', role: 'admin', enabled: true },
    })
  )
  const [size, setSize] = useState<'small' | 'default' | 'large'>('default')
  const [mode, setMode] = useState<'editable' | 'disabled' | 'readPretty'>('editable')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Space wrap>
          <span>尺寸</span>
          <Radio.Group
            optionType="button"
            value={size}
            options={sizeOptions}
            onChange={event => setSize(event.target.value)}
          />
          <span>交互模式</span>
          <Radio.Group
            optionType="button"
            value={mode}
            options={modeOptions}
            onChange={event => {
              setMode(event.target.value)
              form.setPattern(event.target.value)
            }}
          />
        </Space>
        <Form form={form} layout="vertical" size={size}>
          <SchemaField schema={schema} />
        </Form>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
