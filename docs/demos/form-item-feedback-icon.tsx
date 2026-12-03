import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

const CheckIcon = () => <span style={{ color: 'var(--vp-c-green-1, #52c41a)' }}>✓</span>
const CloseIcon = () => <span style={{ color: 'var(--vp-c-red-1, #ff4d4f)' }}>✕</span>

interface FormValues {
  success?: string
  error?: string
}

const schema = createSchema<FormValues>({
  success: f.Input({
    title: '自定义成功图标',
    decoratorProps: {
      feedbackStatus: 'success',
      feedbackText: '已通过',
      feedbackIcon: <CheckIcon />,
    },
  }),
  error: f.Input({
    title: '自定义错误图标',
    decoratorProps: {
      feedbackStatus: 'error',
      feedbackText: '未通过',
      feedbackIcon: <CloseIcon />,
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
