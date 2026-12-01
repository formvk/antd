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
  password?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({
    title: '用户名',
    required: true,
    decoratorProps: { label: ' ' },
    componentProps: { placeholder: '用户名' },
  }),
  password: f.Password({
    title: '密码',
    required: true,
    decoratorProps: { label: ' ' },
    componentProps: { placeholder: '密码', checkStrength: false },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [result, setResult] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="inline" onAutoSubmit={values => setResult(JSON.stringify(values))}>
          <SchemaField schema={schema} />
          <Submit>登录</Submit>
        </Form>
        {result ? <div style={{ color: 'var(--vp-c-green-1, #389e0d)' }}>{result}</div> : null}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
