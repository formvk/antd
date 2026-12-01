import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  basic?: boolean
  text?: boolean
  disabled?: boolean
}

const schema = createSchema<FormValues>({
  basic: f.Switch({ title: '基础开关' }),
  text: f.Switch({
    title: '带文案',
    componentProps: { checkedChildren: '开', unCheckedChildren: '关' },
  }),
  disabled: f.Switch({ title: '禁用', componentProps: { disabled: true } }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { basic: true, text: true, disabled: false } }))

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
