import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  single?: number
  range?: [number, number]
  disabled?: number
}

const schema = createSchema<FormValues>({
  single: f.Slider({ title: '基础滑动条', componentProps: { min: 0, max: 100 } }),
  range: f.Slider({ title: '范围选择', componentProps: { range: true, min: 0, max: 100 } }),
  disabled: f.Slider({ title: '禁用', componentProps: { disabled: true, min: 0, max: 100 } }),
})

const createInitialValues = (): FormValues => ({
  single: 30,
  range: [20, 60],
  disabled: 50,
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
