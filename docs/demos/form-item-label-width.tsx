import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  fixed?: string
  auto?: string
  wrap?: string
}

const schema = createSchema<FormValues>({
  fixed: f.Input({
    title: 'label 固定 160px',
    decoratorProps: { labelWidth: 160 },
  }),
  auto: f.Input({
    title: 'label 宽度 auto',
    decoratorProps: { labelWidth: 'auto' },
  }),
  wrap: f.Input({
    title: '这是一段很长很长且允许换行的 label',
    decoratorProps: { labelWidth: 100, labelWrap: true },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} />
}

export default Demo
