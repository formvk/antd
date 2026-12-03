import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  normal?: string
  noColon?: string
  hidden?: string
}

const schema = createSchema<FormValues>({
  normal: f.Input({ title: '默认 label' }),
  noColon: f.Input({ title: '隐藏冒号', decoratorProps: { colon: false } }),
  hidden: f.Input({ title: '隐藏 label', decoratorProps: { label: ' ' } }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
