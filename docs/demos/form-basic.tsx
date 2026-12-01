import { Submit, SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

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
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm
        schema={schema}
        form={form}
        layout="vertical"
        onAutoSubmit={values => setResult(`提交成功：${JSON.stringify(values)}`)}
        onAutoSubmitFailed={feedbacks =>
          setResult(`提交失败：${feedbacks.map(item => item.messages?.join('')).join('；')}`)
        }
      >
        <Submit>提交</Submit>
      </SchemaForm>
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
  )
}

export default Demo
