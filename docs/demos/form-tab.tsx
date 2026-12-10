import { Reset, SchemaForm, Submit } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  email?: string
  city?: string
  password?: string
  confirm?: string
}

const schema = createSchema<FormValues>({
  tabs: f.FormTab({
    properties: {
      user: f.TabPane({
        componentProps: { key: 'user', tab: '基本信息' },
        properties: {
          name: f.Input({ title: '姓名', required: true }),
          email: f.Input({ title: '邮箱' }),
          city: f.Input({ title: '城市' }),
        },
      }),
      security: f.TabPane({
        componentProps: { key: 'security', tab: '账号安全' },
        properties: {
          password: f.Password({ title: '密码', required: true }),
          confirm: f.Password({ title: '确认密码' }),
        },
      }),
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <SchemaForm schema={schema} form={form} layout="vertical">
      <div style={{ display: 'flex', gap: 8 }}>
        {/* 提交校验失败后，对应标签页上会显示错误数量徽标 */}
        <Submit>提交</Submit>
        <Reset>重置</Reset>
      </div>
    </SchemaForm>
  )
}

export default Demo
