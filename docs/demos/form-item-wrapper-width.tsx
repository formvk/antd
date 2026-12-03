import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  fixed?: string
  auto?: string
  wrap?: number[]
}

const schema = createSchema<FormValues>({
  fixed: f.Input({
    title: '控件固定 240px',
    decoratorProps: { wrapperWidth: 240 },
  }),
  auto: f.Input({
    title: '控件宽度 auto',
    decoratorProps: { wrapperWidth: 'auto' },
  }),
  wrap: f.Select({
    title: '控件允许换行',
    decoratorProps: { wrapperWidth: 120, wrapperWrap: true },
    enum: [
      { label: '选项一', value: 1 },
      { label: '选项二', value: 2 },
      { label: '选项三', value: 3 },
    ],
    componentProps: { mode: 'multiple' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} />
}

export default Demo
