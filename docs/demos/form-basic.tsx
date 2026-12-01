import { Form, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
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
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true }),
  role: f.Select({
    title: '角色',
    required: true,
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [result, setResult] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form
          form={form}
          layout="vertical"
          onAutoSubmit={values => setResult(`提交成功：${JSON.stringify(values)}`)}
          onAutoSubmitFailed={feedbacks =>
            setResult(`提交失败：${feedbacks.map(item => item.messages?.join('')).join('；')}`)
          }
        >
          <SchemaField schema={schema} />
          <Submit>提交</Submit>
        </Form>
        {result && (
          <div
            style={{
              color: result.startsWith('提交成功') ? 'var(--vp-c-green-1, #389e0d)' : 'var(--vp-c-red-1, #cf1322)',
            }}
          >
            {result}
          </div>
        )}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
