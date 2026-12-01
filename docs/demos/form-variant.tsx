import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { Segmented } from 'antd'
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

const schema = createSchema({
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
  const [form] = useState(() => createForm())
  const [variant, setVariant] = useState<Variant>('outlined')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>表单变体</span>
          <Segmented
            value={variant}
            options={variantOptions}
            onChange={value => {
              const next = value as Variant
              setVariant(next)
              // 通过字段状态批量下发 antd 控件的 variant
              form.setFieldState('*', state => {
                state.componentProps = { ...state.componentProps, variant: next }
              })
            }}
          />
        </div>
        <Form form={form} layout="vertical">
          <SchemaField schema={schema} />
        </Form>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
