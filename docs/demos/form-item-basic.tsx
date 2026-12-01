import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  normal?: string
  tooltip?: string
  colon?: string
  noLabel?: string
  asterisk?: string
}

const schema = createSchema<FormValues>({
  normal: f.Input({
    title: '默认 label',
    decoratorProps: { extra: 'extra 会渲染在控件下方' },
  }),
  tooltip: f.Input({
    title: '带提示',
    decoratorProps: { tooltip: 'tooltip 会渲染为 label 后的问号图标' },
  }),
  colon: f.Input({
    title: '隐藏冒号',
    decoratorProps: { colon: false },
  }),
  noLabel: f.Input({
    title: '隐藏 label',
    decoratorProps: { label: ' ' },
  }),
  asterisk: f.Input({
    title: '自定义必填星号',
    required: false,
    decoratorProps: { asterisk: true },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
