import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  normal?: string
  prefix?: string
  maxLength?: string
  disabled?: string
  textarea?: string
}

const schema = createSchema<FormValues>({
  normal: f.Input({ title: '基础输入' }),
  prefix: f.Input({
    title: '前后缀',
    componentProps: { prefix: '¥', suffix: 'RMB', allowClear: true },
  }),
  maxLength: f.Input({
    title: '字数限制',
    componentProps: { maxLength: 10, showCount: true, placeholder: '最多 10 个字符' },
  }),
  disabled: f.Input({ title: '禁用', componentProps: { disabled: true } }),
  textarea: f.TextArea({
    title: '多行文本',
    componentProps: { rows: 3, showCount: true, maxLength: 100 },
  }),
})

const createInitialValues = () => ({
  normal: 'hello',
  prefix: '1999',
  maxLength: 'formvk',
  disabled: '禁用态固定内容',
  textarea: '这是一段多行文本，阅读态会渲染为纯文本。',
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
