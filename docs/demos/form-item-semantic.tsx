import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema, observer } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
  email?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true, description: '跟随表单级语义样式' }),
  email: f.Input({
    title: '邮箱',
    required: true,
    description: '单字段覆盖 label 与 content 样式',
    decoratorProps: {
      classNames: {
        label: 'demo-item-label',
        content: 'demo-item-content',
      },
      styles: {
        label: { color: '#fa8c16' },
        content: { background: '#fff7e6', borderRadius: 6, padding: '0 8px' },
      },
    },
  }),
})

const Demo = observer(() => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <SchemaForm
      schema={schema}
      form={form}
      labelCol={6}
      wrapperCol={12}
      classNames={{
        label: 'demo-form-label',
        content: 'demo-form-content',
      }}
      styles={{
        label: { color: '#1677ff' },
        content: { background: '#f0f5ff', borderRadius: 6, padding: '0 8px' },
      }}
    />
  )
})

export default Demo
