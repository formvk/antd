import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  keyword?: string
  email?: string
}

const schema = createSchema<FormValues>({
  keyword: f.AutoComplete({
    title: '搜索建议',
    enum: [
      { label: 'React', value: 'react' },
      { label: 'Vue', value: 'vue' },
      { label: 'Angular', value: 'angular' },
      { label: 'Formily', value: 'formily' },
    ],
    componentProps: {
      allowClear: true,
      placeholder: '输入关键词',
    },
  }),
  email: f.AutoComplete({
    title: '邮箱补全',
    enum: [
      { label: 'alice@example.com', value: 'alice@example.com' },
      { label: 'bob@example.com', value: 'bob@example.com' },
    ],
    componentProps: {
      placeholder: '输入邮箱',
      filterOption: (input: string, option: any) => option.value.toLowerCase().includes(input.toLowerCase()),
    },
  }),
})

const createInitialValues = (): FormValues => ({
  keyword: 'react',
  email: 'alice@example.com',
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
