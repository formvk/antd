import { SchemaForm } from '@formvk/antd'
import { connect, createForm, createSchema, mapProps } from '@formvk/react'
import { InputNumber, Select, Space } from 'antd'
import type { FC } from 'react'
import { useState } from 'react'

import { f } from '@/form-components'

interface IPriceValue {
  amount?: number
  currency?: string
}

interface IPriceInputProps {
  value?: IPriceValue
  onChange?: (value: IPriceValue) => void
}

const PriceInputBase: FC<IPriceInputProps> = props => {
  const current = props.value ?? {}
  return (
    <Space.Compact style={{ width: '100%' }}>
      <InputNumber
        style={{ width: '100%' }}
        value={current.amount}
        onChange={amount => props.onChange?.({ ...current, amount: amount ?? undefined })}
      />
      <Select
        style={{ width: 90 }}
        value={current.currency ?? 'CNY'}
        onChange={currency => props.onChange?.({ ...current, currency })}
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

interface FormValues {
  product?: string
  price?: IPriceValue
}

const schema = createSchema<FormValues>({
  product: f.Input({ title: '商品名称', required: true }),
  // 自定义控件直接以组件引用方式接入，无需额外注册
  price: f.Field({ title: '价格', required: true, component: PriceInput }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [result, setResult] = useState('')

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm
        schema={schema}
        form={form}
        layout="vertical"
        onAutoSubmit={values => setResult(JSON.stringify(values))}
      />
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
  )
}

export default Demo
