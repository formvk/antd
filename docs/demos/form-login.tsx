import { Submit, SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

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
    content: '记住我',
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { remember: true } }))
  const [result, setResult] = useState('')

  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <SchemaForm
        schema={schema}
        form={form}
        layout="vertical"
        onAutoSubmit={values => setResult(JSON.stringify(values))}
      >
        <Submit block>登录</Submit>
      </SchemaForm>
      <div style={{ textAlign: 'center', color: 'var(--vp-c-text-2, #666)' }}>
        还没有账号？
        <a href="#register" onClick={event => event.preventDefault()}>
          立即注册
        </a>
      </div>
      {result ? <div style={{ color: 'var(--vp-c-green-1, #389e0d)' }}>{result}</div> : null}
    </div>
  )
}

export default Demo
