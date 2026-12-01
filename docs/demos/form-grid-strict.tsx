import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  email?: string
  mobile?: string
  company?: string
  city?: string
  address?: string
}

const schema = createSchema<FormValues>({
  grid: f.FormGrid({
    componentProps: {
      minWidth: 180,
      maxWidth: 260,
      maxColumns: 4,
      columnGap: 16,
      rowGap: 8,
      strictAutoFit: true,
      colWrap: true,
    },
    properties: {
      name: f.Input({ title: '姓名' }),
      email: f.Input({ title: '邮箱（gridSpan 2）', decoratorProps: { gridSpan: 2 } }),
      mobile: f.Input({ title: '手机号' }),
      company: f.Input({ title: '公司' }),
      city: f.Input({ title: '城市' }),
      address: f.Input({ title: '地址（gridSpan 3）', decoratorProps: { gridSpan: 3 } }),
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
