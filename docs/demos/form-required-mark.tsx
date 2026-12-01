import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

// $self.required 保证只有必填字段显示星号，requiredMark 控制整体是否展示
const asterisk = '{{$values.requiredMark ? $self.required : false}}'

interface FormValues {
  requiredMark?: boolean
  username?: string
  nickname?: string
}

const schema = createSchema<FormValues>({
  requiredMark: f.RadioGroup({
    title: '必选样式',
    enum: [
      { label: '默认', value: true },
      { label: '隐藏星号', value: false },
    ],
    componentProps: { optionType: 'button' },
  }),
  username: f.Input({
    title: '用户名',
    required: true,
    decoratorProps: { asterisk, tooltip: '这是必填字段' },
  }),
  nickname: f.Input({
    title: '昵称',
    decoratorProps: { asterisk, tooltip: '这是可选字段' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { requiredMark: true } }))

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
