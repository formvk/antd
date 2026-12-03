import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  error?: string
  warning?: string
  success?: string
  pending?: string
}

const schema = createSchema<FormValues>({
  error: f.Input({
    title: 'error',
    decoratorProps: { feedbackStatus: 'error', feedbackText: '校验失败' },
  }),
  warning: f.Input({
    title: 'warning',
    decoratorProps: { feedbackStatus: 'warning', feedbackText: '存在风险' },
  }),
  success: f.Input({
    title: 'success',
    decoratorProps: { feedbackStatus: 'success', feedbackText: '校验通过' },
  }),
  pending: f.Input({
    title: 'pending',
    decoratorProps: { feedbackStatus: 'pending', feedbackText: '校验中…' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
