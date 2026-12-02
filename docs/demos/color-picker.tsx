import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  brand?: string
  clearable?: string
}

const schema = createSchema<FormValues>({
  brand: f.ColorPicker({
    title: '主题色',
    componentProps: { showText: true },
  }),
  clearable: f.ColorPicker({
    title: '可清空',
    componentProps: { allowClear: true, showText: true },
  }),
})

const createInitialValues = (): FormValues => ({
  brand: '#1677ff',
  clearable: '#52c41a',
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
