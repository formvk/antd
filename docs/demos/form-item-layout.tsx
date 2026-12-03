import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  horizontal?: string
  vertical?: string
  inline?: string
}

const schema = createSchema<FormValues>({
  horizontal: f.Input({ title: 'horizontal（默认）' }),
  vertical: f.Input({
    title: '单项 vertical',
    decoratorProps: { layout: 'vertical' },
  }),
  inline: f.Input({
    title: '单项 inline',
    decoratorProps: { layout: 'inline' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} />
}

export default Demo
