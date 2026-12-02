import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema, observer } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

type Layout = 'horizontal' | 'vertical' | 'inline'

const layouts: { label: string; value: Layout }[] = [
  { label: 'horizontal', value: 'horizontal' },
  { label: 'vertical', value: 'vertical' },
  { label: 'inline', value: 'inline' },
]

interface FormValues {
  layout: Layout
  username?: string
  role?: 'admin' | 'guest'
  remark?: string
}

const schema = createSchema<FormValues>({
  // 顶部配置字段，直接消费表单数据驱动表单布局
  layout: f.Segmented({
    title: 'layout',
    enum: layouts,
    // 布局切换控件不跟随 inline 的固定控件宽度
    decoratorProps: { wrapperWidth: 'auto' },
  }),
  username: f.Input({ title: '用户名', required: true }),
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
  const [form] = useState(() => createForm<FormValues>({ values: { layout: 'horizontal' } }))

  return (
    <SchemaForm
      schema={schema}
      form={form}
      layout={form.values.layout}
      // inline 下给每个控件固定宽度，避免按内容宽度挤压
      wrapperWidth={form.values.layout === 'inline' ? 200 : undefined}
    />
  )
})

export default Demo
