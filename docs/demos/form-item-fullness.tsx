import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  normal?: string
  fullness?: string
}

const schema = createSchema<FormValues>({
  normal: f.Input({ title: '默认宽度' }),
  fullness: f.Input({
    title: '撑满整行',
    decoratorProps: { fullness: true },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} />
}

export default Demo
