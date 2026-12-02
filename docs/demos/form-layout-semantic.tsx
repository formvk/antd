import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema, observer } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
  email?: string
  role?: 'admin' | 'guest'
  remark?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true, description: '用于登录' }),
  email: f.Input({ title: '邮箱', required: true, description: '用于接收通知' }),
  role: f.Select({
    title: '角色',
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
  remark: f.Input({
    title: '备注',
    description: '可选补充说明',
    decoratorProps: {
      feedbackStatus: 'error',
      feedbackText: '这里展示帮助信息的语义化样式',
    },
  }),
})

const Demo = observer(() => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <SchemaForm
      schema={schema}
      form={form}
      labelCol={6}
      wrapperCol={12}
      classNames={{
        root: 'demo-form-root',
        label: 'demo-form-label',
        content: 'demo-form-content',
        help: 'demo-form-help',
        helpItem: 'demo-form-help-item',
        extra: 'demo-form-extra',
      }}
      styles={{
        label: { color: '#1677ff', fontWeight: 500 },
        content: { background: '#f0f5ff', borderRadius: 6, padding: '0 8px' },
        help: { marginTop: 4 },
        helpItem: { color: '#cf1322' },
        extra: { fontStyle: 'italic' },
      }}
    />
  )
})

export default Demo
