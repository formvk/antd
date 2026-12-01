import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  group?: 'a' | 'b' | 'c'
  buttonGroup?: 'day' | 'week' | 'month'
  single?: boolean
}

const schema = createSchema<FormValues>({
  group: f.RadioGroup({
    title: '单选组',
    enum: [
      { label: '选项 A', value: 'a' },
      { label: '选项 B', value: 'b' },
      { label: '选项 C', value: 'c' },
    ],
  }),
  buttonGroup: f.RadioGroup({
    title: '按钮样式',
    enum: [
      { label: '日', value: 'day' },
      { label: '周', value: 'week' },
      { label: '月', value: 'month' },
    ],
    componentProps: {
      optionType: 'button',
      buttonStyle: 'solid',
    },
  }),
  single: f.Radio({
    title: '单个 Radio（布尔值）',
    componentProps: { children: '同意协议' },
  }),
})

const createInitialValues = (): FormValues => ({
  group: 'b',
  buttonGroup: 'week',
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
