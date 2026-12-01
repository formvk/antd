import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import type { Dayjs } from 'dayjs'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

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
  // 顶部配置字段，值变化时把 variant 批量下发到其余字段
  variant: f.Segmented({
    title: '表单变体',
    enum: variantOptions,
    reactions: [
      field => {
        field.form.query('*').forEach((target, address) => {
          if (String(address) === 'variant') return
          target.setComponentProps({ variant: field.value as Variant })
        })
      },
    ],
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

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { variant: 'outlined' } }))

  return (
    <OptionsProvider>
      <Form form={form} layout="vertical">
        <SchemaField schema={schema} />
      </Form>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
