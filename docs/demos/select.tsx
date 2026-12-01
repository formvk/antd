import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  single?: 'a' | 'b'
  multiple?: ('react' | 'vue' | 'angular')[]
  search?: 'hangzhou' | 'shanghai' | 'beijing'
}

const schema = createSchema<FormValues>({
  single: f.Select({
    title: '单选',
    enum: [
      { label: '选项一', value: 'a' },
      { label: '选项二', value: 'b' },
    ],
    componentProps: { allowClear: true, placeholder: '请选择' },
  }),
  multiple: f.Select({
    title: '多选',
    enum: [
      { label: 'React', value: 'react' },
      { label: 'Vue', value: 'vue' },
      { label: 'Angular', value: 'angular' },
    ],
    componentProps: {
      mode: 'multiple',
      allowClear: true,
    },
  }),
  search: f.Select({
    title: '可搜索',
    enum: [
      { label: '杭州', value: 'hangzhou' },
      { label: '上海', value: 'shanghai' },
      { label: '北京', value: 'beijing' },
    ],
    componentProps: {
      showSearch: true,
    },
  }),
})

const createInitialValues = (): FormValues => ({
  single: 'a',
  multiple: ['react', 'vue'],
  search: 'hangzhou',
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
