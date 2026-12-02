import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema, observer } from '@formvk/react'
import type { Dayjs } from 'dayjs'
import { useState } from 'react'

import { f } from '@/form-components'

type Variant = 'outlined' | 'filled' | 'borderless' | 'underlined'

const variantOptions: { label: string; value: Variant }[] = [
  { label: 'outlined', value: 'outlined' },
  { label: 'filled', value: 'filled' },
  { label: 'borderless', value: 'borderless' },
  { label: 'underlined', value: 'underlined' },
]

interface FormValues {
  variant?: Variant
  input?: string
  number?: number
  select?: 'demo' | 'other'
  date?: Dayjs
  password?: string
}

const schema = createSchema<FormValues>({
  // 顶部配置字段，直接消费表单数据驱动表单变体
  variant: f.Segmented({
    title: '表单变体',
    enum: variantOptions,
  }),
  input: f.Input({ title: 'Input', required: true }),
  number: f.InputNumber({
    title: 'InputNumber',
    required: true,
    componentProps: { style: { width: '100%' } },
  }),
  select: f.Select({
    title: 'Select',
    required: true,
    enum: [
      { label: '演示选项', value: 'demo' },
      { label: '其他选项', value: 'other' },
    ],
  }),
  date: f.DatePicker({ title: 'DatePicker', required: true }),
  password: f.Password({ title: 'Password' }),
})

const Demo = observer(() => {
  const [form] = useState(() => createForm<FormValues>({ values: { variant: 'outlined' } }))

  return <SchemaForm schema={schema} form={form} layout="vertical" variant={form.values.variant} />
})

export default Demo
