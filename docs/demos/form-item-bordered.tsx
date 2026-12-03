import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  bordered?: string
  noBorder?: string
}

const schema = createSchema<FormValues>({
  bordered: f.Input({ title: '显示边框（默认）' }),
  noBorder: f.Input({
    title: '隐藏边框',
    decoratorProps: { bordered: false },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} />
}

export default Demo
