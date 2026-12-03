import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  styled?: string
}

const schema = createSchema<FormValues>({
  styled: f.Input({
    title: 'labelStyle / wrapperStyle',
    decoratorProps: {
      labelStyle: { color: 'var(--vp-c-brand-1, #1677ff)' },
      wrapperStyle: {
        background: 'var(--vp-c-brand-soft, rgba(22, 119, 255, 0.06))',
        padding: 4,
        borderRadius: 4,
      },
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} className="form-item-advanced" style={{ padding: 8 }} />
}

export default Demo
