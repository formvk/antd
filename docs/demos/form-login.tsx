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
  remember?: boolean
}

const schema = createSchema<FormValues>({
  username: f.Input({
    title: '用户名',
    required: true,
    componentProps: { placeholder: '用户名' },
  }),
  password: f.Password({
    title: '密码',
    required: true,
    componentProps: { placeholder: '密码', checkStrength: false },
  }),
  remember: f.Checkbox({
    title: ' ',
    componentProps: { children: '记住我' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { remember: true } }))
  const [result, setResult] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
        <Form form={form} layout="vertical" onAutoSubmit={values => setResult(JSON.stringify(values))}>
          <SchemaField schema={schema} />
          <Submit block>登录</Submit>
        </Form>
        <div style={{ textAlign: 'center', color: 'var(--vp-c-text-2, #666)' }}>
          还没有账号？<a>立即注册</a>
        </div>
        {result ? <div style={{ color: 'var(--vp-c-green-1, #389e0d)' }}>{result}</div> : null}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
