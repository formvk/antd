import { Submit, SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [log, setLog] = useState('')

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm schema={schema} form={form} layout="vertical">
        <Submit
          onSubmit={values => setLog(`onSubmit：${JSON.stringify(values)}`)}
          onSubmitSuccess={values => setLog(`onSubmitSuccess：${JSON.stringify(values)}`)}
          onSubmitFailed={feedbacks => setLog(`onSubmitFailed：${feedbacks.length} 条错误`)}
        >
          提交
        </Submit>
      </SchemaForm>
      {log && <div>{log}</div>}
    </div>
  )
}

export default Demo
