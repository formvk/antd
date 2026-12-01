import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  remark?: string
  username?: string
  email?: string
  company?: string
  role?: string
  city?: string
}

const schema = createSchema<FormValues>({
  grid: f.FormGrid({
    componentProps: { minWidth: 200, maxColumns: 3 },
    properties: {
      // 放在首位，保证它从某一行第一列开始，右侧有足够列数可供跨列
      remark: f.Input({
        title: '备注（gridSpan 占 2 列）',
        decoratorProps: { gridSpan: 2 },
      }),
      username: f.Input({ title: '用户名（默认占 1 列）' }),
      email: f.Input({ title: '邮箱（默认占 1 列）' }),
      company: f.Input({ title: '公司' }),
      role: f.Input({ title: '角色' }),
      city: f.Input({ title: '城市' }),
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
