import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { connect, createForm, createSchema, createSchemaOptions, mapProps, SchemaField } from '@formvk/react'
import { InputNumber, Select, Space } from 'antd'
import type { FC } from 'react'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

interface IPriceValue {
  amount?: number
  currency?: string
}

interface IPriceInputProps {
  value?: IPriceValue
  onChange?: (value: IPriceValue) => void
}

const PriceInputBase: FC<IPriceInputProps> = ({ value, onChange }) => {
  const current = value ?? {}
  return (
    <Space.Compact style={{ width: '100%' }}>
      <InputNumber
        style={{ width: '100%' }}
        value={current.amount}
        onChange={amount => onChange?.({ ...current, amount: amount ?? undefined })}
      />
      <Select
        style={{ width: 90 }}
        value={current.currency ?? 'CNY'}
        onChange={currency => onChange?.({ ...current, currency })}
        options={[
          { label: '¥', value: 'CNY' },
          { label: '$', value: 'USD' },
        ]}
      />
    </Space.Compact>
  )
}

// 通过 connect 注入 value / onChange，mapProps 负责把字段状态映射到组件
const PriceInput = connect(
  PriceInputBase,
  mapProps((props: IPriceInputProps) => props)
)

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { ...fieldComponents, PriceInput },
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface FormValues {
  product?: string
  price?: IPriceValue
}

const schema = createSchema<FormValues>({
  product: f.Input({ title: '商品名称', required: true }),
  price: f.PriceInput({ title: '价格', required: true }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [result, setResult] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="vertical" onAutoSubmit={values => setResult(JSON.stringify(values))}>
          <SchemaField schema={schema} />
        </Form>
        {result ? (
          <pre
            style={{
              margin: 0,
              padding: 12,
              borderRadius: 6,
              background: 'var(--vp-c-bg-soft, #f5f5f5)',
              fontSize: 12,
            }}
          >
            {result}
          </pre>
        ) : null}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
