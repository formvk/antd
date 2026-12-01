import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  normal?: string
  tooltip?: string
  error?: string
}

const schema = createSchema<FormValues>({
  normal: f.Input({ title: '默认' }),
  tooltip: f.Input({ title: '提示文本布局', decoratorProps: { tooltip: '鼠标悬浮查看提示' } }),
  error: f.Input({ title: '校验反馈', decoratorProps: { feedbackStatus: 'error', feedbackText: '出错了' } }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <SchemaForm
      schema={schema}
      form={form}
      layout="vertical"
      size="large"
      feedbackLayout="terse"
      tooltipLayout="text"
      bordered
      inset
      fullness
    />
  )
}

export default Demo
