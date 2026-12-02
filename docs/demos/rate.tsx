import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  score?: number
  half?: number
  custom?: number
}

const schema = createSchema<FormValues>({
  score: f.Rate({ title: '基础评分' }),
  half: f.Rate({ title: '半星', componentProps: { allowHalf: true, count: 5 } }),
  custom: f.Rate({ title: '自定义图标', componentProps: { character: 'A', count: 5 } }),
})

const createInitialValues = (): FormValues => ({
  score: 4,
  half: 3.5,
  custom: 3,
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
