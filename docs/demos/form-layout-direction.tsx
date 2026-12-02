import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema, observer } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  direction: 'ltr' | 'rtl'
  username?: string
  email?: string
  role?: 'admin' | 'guest'
  remark?: string
}

const schema = createSchema<FormValues>({
  // 顶部配置字段，直接消费表单数据驱动表单方向
  direction: f.Segmented({
    title: 'direction',
    enum: [
      { label: 'LTR', value: 'ltr' },
      { label: 'RTL', value: 'rtl' },
    ],
  }),
  username: f.Input({ title: '用户名', required: true }),
  email: f.Input({ title: '邮箱' }),
  role: f.Select({
    title: '角色',
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
  remark: f.Input({ title: '备注' }),
})

const Demo = observer(() => {
  const [form] = useState(() => createForm<FormValues>({ values: { direction: 'ltr' } }))

  return <SchemaForm schema={schema} form={form} direction={form.values.direction} labelCol={6} wrapperCol={12} />
})

export default Demo
