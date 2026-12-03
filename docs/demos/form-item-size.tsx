import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  small?: string
  defaultSize?: string
  large?: string
}

const schema = createSchema<FormValues>({
  small: f.Input({
    title: 'small',
    decoratorProps: { size: 'small' },
  }),
  defaultSize: f.Input({ title: 'default' }),
  large: f.Input({
    title: 'large',
    decoratorProps: { size: 'large' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} />
}

export default Demo
