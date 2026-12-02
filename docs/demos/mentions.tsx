import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  comment?: string
  custom?: string
}

const schema = createSchema<FormValues>({
  comment: f.Mentions({
    title: '提及成员',
    enum: [
      { label: 'Alice', value: 'alice' },
      { label: 'Bob', value: 'bob' },
      { label: 'Carol', value: 'carol' },
    ],
    componentProps: {
      rows: 3,
      placeholder: '输入 @ 唤起提及',
    },
  }),
  custom: f.Mentions({
    title: '自定义触发符',
    enum: [
      { label: '杭州', value: 'hangzhou' },
      { label: '上海', value: 'shanghai' },
    ],
    componentProps: {
      prefix: '#',
      rows: 2,
      placeholder: '输入 # 唤起选项',
    },
  }),
})

const createInitialValues = (): FormValues => ({
  comment: '@alice',
  custom: '#hangzhou',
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
