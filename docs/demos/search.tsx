import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  keyword?: string
  withButton?: string
}

const schema = createSchema<FormValues>({
  keyword: f.Search({
    title: '搜索',
    componentProps: { placeholder: '输入关键词', allowClear: true },
  }),
  withButton: f.Search({
    title: '带搜索按钮',
    componentProps: { enterButton: '搜索', placeholder: '输入关键词' },
  }),
})

const createInitialValues = (): FormValues => ({
  keyword: 'formily',
  withButton: 'antd',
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
