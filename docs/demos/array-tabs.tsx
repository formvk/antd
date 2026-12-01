import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface MemberValues {
  name?: string
  email?: string
}

interface FormValues {
  members?: MemberValues[]
}

const schema = createSchema<FormValues>({
  members: f.ArrayTabs(
    f.Object({
      name: f.Input({ title: '姓名', required: true }),
      email: f.Input({ title: '邮箱' }),
    }),
    { title: '成员' }
  ),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        members: [{ name: 'Alice', email: 'alice@example.com' }],
      },
    })
  )

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
