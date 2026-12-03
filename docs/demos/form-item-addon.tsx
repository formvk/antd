import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  normal?: string
  addon?: string
}

const schema = createSchema<FormValues>({
  normal: f.Input({ title: '默认 label' }),
  addon: f.Input({
    title: '前后插槽',
    decoratorProps: {
      addonBefore: <span style={{ color: 'var(--vp-c-brand-1, #1677ff)' }}>[前]</span>,
      addonAfter: <span style={{ color: 'var(--vp-c-brand-1, #1677ff)' }}>[后]</span>,
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} />
}

export default Demo
