import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { Button, Space } from 'antd'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface ProfileValues {
  name?: string
  contact?: {
    email?: string
  }
}

interface FormValues {
  profile?: ProfileValues
  skills?: string[]
}

const schema = createSchema<FormValues>({
  profile: f.Object({
    name: f.Input({ title: '姓名' }),
    contact: f.Object({
      email: f.Input({ title: '邮箱' }),
    }),
  }),
  skills: f.ArrayItems(f.Input({ title: '技能' }), {
    properties: {
      add: f.Addition({ title: '新增技能' }),
    },
  }),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        profile: { name: 'Alice', contact: { email: 'alice@example.com' } },
        skills: ['React'],
      },
    })
  )
  const [output, setOutput] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="vertical">
          <SchemaField schema={schema} />
        </Form>
        <Space wrap>
          <Button onClick={() => form.setValuesIn('profile.contact.email', 'bob@example.com')}>
            setValuesIn('profile.contact.email')
          </Button>
          <Button onClick={() => form.setValuesIn('skills.1', 'TypeScript')}>setValuesIn('skills.1')</Button>
          <Button onClick={() => setOutput(JSON.stringify(form.getValuesIn('profile'), null, 2))}>
            getValuesIn('profile')
          </Button>
          <Button
            onClick={() => {
              form
                .validate('skills.*')
                .then(() => setOutput('skills 校验通过'))
                .catch(() => setOutput('skills 校验失败'))
            }}
          >
            validate('skills.*')
          </Button>
          <Button onClick={() => setOutput(JSON.stringify(form.values, null, 2))}>读取 values</Button>
        </Space>
        {output ? (
          <pre
            style={{
              margin: 0,
              padding: 12,
              borderRadius: 6,
              background: 'var(--vp-c-bg-soft, #f5f5f5)',
              fontSize: 12,
              whiteSpace: 'pre-wrap',
            }}
          >
            {output}
          </pre>
        ) : null}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
