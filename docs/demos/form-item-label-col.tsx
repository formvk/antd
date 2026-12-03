import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({
    title: 'labelCol / wrapperCol',
    decoratorProps: { labelCol: 6, wrapperCol: 10 },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} />
}

export default Demo
