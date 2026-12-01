import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  group?: ('read' | 'sport' | 'music')[]
  vertical?: ('apple' | 'banana')[]
  single?: boolean
}

const schema = createSchema<FormValues>({
  group: f.CheckboxGroup({
    title: '多选组',
    enum: [
      { label: '阅读', value: 'read' },
      { label: '运动', value: 'sport' },
      { label: '音乐', value: 'music' },
    ],
  }),
  vertical: f.CheckboxGroup({
    title: '纵向排列',
    enum: [
      { label: '苹果', value: 'apple' },
      { label: '香蕉', value: 'banana' },
    ],
    componentProps: {
      style: { display: 'grid', gap: 8 },
    },
  }),
  single: f.Checkbox({
    title: '单个 Checkbox（布尔值）',
    componentProps: { children: '订阅通知' },
  }),
})

const createInitialValues = (): FormValues => ({
  group: ['read', 'music'],
  vertical: ['apple'],
  single: true,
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
