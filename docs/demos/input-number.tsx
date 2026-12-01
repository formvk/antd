import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  basic?: number
  step?: number
  precision?: number
  formatter?: number
}

const schema = createSchema<FormValues>({
  basic: f.InputNumber({ title: '基础数字', componentProps: { min: 0, max: 100 } }),
  step: f.InputNumber({ title: '步长 5', componentProps: { step: 5 } }),
  precision: f.InputNumber({ title: '保留两位小数', componentProps: { precision: 2, step: 0.01 } }),
  formatter: f.InputNumber({
    title: '格式化',
    componentProps: {
      style: { width: 220 },
      formatter: value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ','),
      parser: value => Number(value!.replace(/\$\s?|(,*)/g, '')),
    },
  }),
})

const createInitialValues = () => ({
  basic: 10,
  step: 10,
  precision: 1.5,
  formatter: 12345,
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: createInitialValues() }))
  const [readPrettyForm] = useState(() =>
    createForm<FormValues>({ pattern: 'readPretty', values: createInitialValues() })
  )

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <SchemaForm schema={schema} form={form} layout="vertical" />
      <div>
        <div style={{ marginBottom: 12, fontWeight: 600 }}>阅读态（readPretty）</div>
        <SchemaForm schema={schema} form={readPrettyForm} layout="vertical" previewTextPlaceholder="—" />
      </div>
    </div>
  )
}

export default Demo
