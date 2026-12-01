import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema, observer } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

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
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm schema={schema} form={form} layout="vertical" />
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
  )
})

export default Demo
