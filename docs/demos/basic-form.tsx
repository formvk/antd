import { Reset, Submit, SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { DemoOutput, f } from '@/form-components'

interface FormValues {
  username?: string
  role?: 'admin' | 'guest'
  remark?: string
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
  remark: f.Input({
    title: '备注',
    componentProps: { placeholder: '选填' },
  }),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        username: 'alice',
        role: 'admin',
      },
    })
  )
  const [submitted, setSubmitted] = useState('')

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <SchemaForm schema={schema} form={form}>
        <div style={{ display: 'flex', gap: 8 }}>
          <Submit onSubmit={values => setSubmitted(JSON.stringify(values, null, 2))}>提交</Submit>
          <Reset>重置</Reset>
        </div>
      </SchemaForm>
      {submitted && <DemoOutput>{submitted}</DemoOutput>}
    </div>
  )
}

export default Demo
