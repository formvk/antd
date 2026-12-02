import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface UserValues {
  name?: string
  email?: string
}

interface FormValues {
  users?: UserValues[]
}

const schema = createSchema<FormValues>({
  users: f.ArrayCards(
    f.Object({
      index: f.Index(),
      name: f.Input({ title: '姓名', required: true }),
      email: f.Input({ title: '邮箱' }),
      remove: f.Remove({ content: '删除' }),
    }),
    {
      properties: {
        add: f.Addition({ content: '新增卡片' }),
      },
    }
  ),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        users: [{ name: 'Alice', email: 'alice@example.com' }],
      },
    })
  )

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
