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

interface FormValues {
  name?: string
  age?: number
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名（监听）' }),
  age: f.InputNumber({ title: '年龄（不监听）' }),
})

const Demo = observer(() => {
  const [form] = useState(() => createForm<FormValues>())
  // observer 内读取字段值，对应 antd 的 Form.useWatch
  const name = form.getValuesIn('name') as string | undefined

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="vertical">
          <SchemaField schema={schema} />
        </Form>
        <pre
          style={{
            margin: 0,
            padding: 12,
            borderRadius: 6,
            background: 'var(--vp-c-bg-soft, #f5f5f5)',
            fontSize: 12,
          }}
        >
          {`Name Value: ${name ?? ''}`}
          {'\n'}
          {`Custom Value: name: ${name ?? ''}`}
        </pre>
      </div>
    </OptionsProvider>
  )
})

export default withDemoTheme(Demo)
