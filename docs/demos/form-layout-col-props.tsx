import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
  email?: string
  mobile?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名' }),
  email: f.Input({ title: '邮箱' }),
  mobile: f.Input({ title: '手机号' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <SchemaForm schema={schema} form={form} labelCol={{ span: 5, offset: 1 }} wrapperCol={{ span: 10, offset: 1 }} />
  )
}

export default Demo
