import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  left?: string
  right?: string
}

const schema = createSchema<FormValues>({
  left: f.Input({
    title: '控件左对齐（默认）',
    decoratorProps: { wrapperAlign: 'left' },
  }),
  right: f.Input({
    title: '控件右对齐',
    decoratorProps: { wrapperAlign: 'right' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} />
}

export default Demo
