import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
  email?: string
  mobile?: string
  x?: string
  y?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名' }),
  email: f.Input({ title: '邮箱' }),
  mobile: f.Input({ title: '手机号' }),
  x: f.Input({ title: 'X 坐标' }),
  y: f.Input({ title: 'Y 坐标' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} labelCol={4} wrapperCol={8} layout="horizontal" />
}

export default Demo
