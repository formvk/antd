import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  extra?: string
  description?: string
}

const schema = createSchema<FormValues>({
  extra: f.Input({
    title: 'decoratorProps.extra',
    decoratorProps: { extra: 'extra 会渲染在控件下方' },
  }),
  description: f.Input({
    title: 'schema.description',
    description: '未传 extra 时会读取 schema.description 作为补充说明',
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
