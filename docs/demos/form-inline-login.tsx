import { Submit, SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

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
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm
        schema={schema}
        form={form}
        layout="inline"
        onAutoSubmit={values => setResult(JSON.stringify(values))}
      >
        <Submit>登录</Submit>
      </SchemaForm>
      {result ? <div style={{ color: 'var(--vp-c-green-1, #389e0d)' }}>{result}</div> : null}
    </div>
  )
}

export default Demo
