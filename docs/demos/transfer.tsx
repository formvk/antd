import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

const options = Array.from({ length: 8 }).map((_, index) => ({
  label: `成员 ${index + 1}`,
  value: String(index),
}))

interface FormValues {
  members?: string[]
}

const schema = createSchema<FormValues>({
  members: f.Transfer({
    title: '选择成员',
    enum: options,
    componentProps: {
      titles: ['待选', '已选'],
      showSearch: true,
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { members: ['1', '3'] } }))

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
