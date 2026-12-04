import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  period?: 'day' | 'week' | 'month'
  blockMode?: 'all' | 'unread'
  size?: 'small' | 'large'
}

const createInitialValues = (): FormValues => ({
  period: 'week',
  blockMode: 'all',
  size: 'large',
})

const schema = createSchema<FormValues>({
  period: f.Segmented({
    title: '统计周期',
    enum: [
      { label: '日', value: 'day' },
      { label: '周', value: 'week' },
      { label: '月', value: 'month' },
    ],
  }),
  blockMode: f.Segmented({
    title: '块级展示',
    enum: [
      { label: '全部消息', value: 'all' },
      { label: '未读消息', value: 'unread' },
    ],
    componentProps: {
      block: true,
    },
  }),
  size: f.Segmented({
    title: '尺寸',
    enum: [
      { label: '小', value: 'small' },
      { label: '大', value: 'large' },
    ],
    componentProps: {
      size: 'large',
    },
  }),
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
