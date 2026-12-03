import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  required?: string
  optionalWithAsterisk?: string
  requiredWithoutAsterisk?: string
}

const schema = createSchema<FormValues>({
  required: f.Input({ title: '必填（默认星号）', required: true }),
  optionalWithAsterisk: f.Input({
    title: '非必填（强制星号）',
    decoratorProps: { asterisk: true },
  }),
  requiredWithoutAsterisk: f.Input({
    title: '必填（隐藏星号）',
    required: true,
    decoratorProps: { asterisk: false },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
