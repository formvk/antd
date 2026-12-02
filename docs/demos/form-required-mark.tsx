import { SchemaForm } from '@formvk/antd'
import type { RequiredMark } from '@formvk/antd'
import { createForm, createSchema, observer } from '@formvk/react'
import { Tag } from 'antd'
import { useState } from 'react'

import { f } from '@/form-components'

type RequiredMarkMode = 'default' | 'optional' | 'hidden' | 'custom'

interface FormValues {
  requiredMark: RequiredMarkMode
  username?: string
  nickname?: string
}

const schema = createSchema<FormValues>({
  // 顶部配置字段，直接消费表单数据驱动必填标记
  requiredMark: f.RadioGroup({
    title: '必填标记',
    enum: [
      { label: '默认', value: 'default' },
      { label: '可选标记', value: 'optional' },
      { label: '隐藏标记', value: 'hidden' },
      { label: '自定义渲染', value: 'custom' },
    ],
    componentProps: { optionType: 'button' },
  }),
  username: f.Input({
    title: '用户名',
    required: true,
    decoratorProps: { tooltip: '这是必填字段' },
  }),
  nickname: f.Input({
    title: '昵称',
    decoratorProps: { tooltip: '这是可选字段' },
  }),
})

// 与 antd 一致：自定义函数接收 label 与 required 状态，返回值作为 label 内容
const customRequiredMark: RequiredMark = (label, { required }) => (
  <>
    <Tag color={required ? 'error' : 'warning'}>{required ? 'Required' : 'optional'}</Tag>
    {label}
  </>
)

const Demo = observer(() => {
  const [form] = useState(() => createForm<FormValues>({ values: { requiredMark: 'default' } }))
  const mode = form.values.requiredMark
  const requiredMark: RequiredMark =
    mode === 'custom' ? customRequiredMark : mode === 'optional' ? 'optional' : mode !== 'hidden'

  return <SchemaForm schema={schema} form={form} layout="vertical" requiredMark={requiredMark} />
})

export default Demo
