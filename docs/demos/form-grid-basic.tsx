import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

const fields = ['name', 'email', 'mobile', 'company', 'city', 'remark'] as const
const titles = ['姓名', '邮箱', '手机号', '公司', '城市', '备注']

interface FormValues {
  name?: string
  email?: string
  mobile?: string
  company?: string
  city?: string
  remark?: string
}

const schema = createSchema<FormValues>({
  grid: f.FormGrid({
    componentProps: {
      minWidth: 200,
      minColumns: 1,
      maxColumns: 3,
      colWrap: true,
    },
    properties: Object.fromEntries(fields.map((key, index) => [key, f.Input({ title: titles[index] })])),
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
