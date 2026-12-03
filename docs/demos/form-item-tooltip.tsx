import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

const QuestionCircleFilled = () => (
  <span
    style={{
      display: 'inline-flex',
      width: 14,
      height: 14,
      borderRadius: '50%',
      background: '#faad14',
      color: '#fff',
      fontSize: 10,
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    ?
  </span>
)

interface FormValues {
  icon?: string
  text?: string
  customIcon?: string
}

const schema = createSchema<FormValues>({
  icon: f.Input({
    title: '默认图标',
    decoratorProps: { tooltip: '默认以问号图标展示提示' },
  }),
  text: f.Input({
    title: '文本形式',
    decoratorProps: { tooltip: '提示直接用文本展示', tooltipLayout: 'text' },
  }),
  customIcon: f.Input({
    title: '自定义图标',
    decoratorProps: {
      tooltip: 'tooltipIcon 接受任意 ReactNode',
      tooltipIcon: <QuestionCircleFilled />,
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
