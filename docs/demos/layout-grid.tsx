import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
  email?: string
  role?: 'admin' | 'guest'
  city?: string
  company?: string
  remark?: string
}

const schema = createSchema<FormValues>({
  grid: f.FormGrid({
    componentProps: {
      minWidth: 220,
      maxColumns: 3,
    },
    properties: {
      username: f.Input({ title: '用户名' }),
      email: f.Input({ title: '邮箱' }),
      role: f.Select({
        title: '角色',
        enum: [
          { label: '管理员', value: 'admin' },
          { label: '访客', value: 'guest' },
        ],
      }),
      city: f.Input({ title: '城市' }),
      company: f.Input({ title: '公司' }),
      remark: f.Input({ title: '备注' }),
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
