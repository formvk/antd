import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  email?: string
  company?: string
  remark?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '跟随 Form 的 horizontal' }),
  email: f.Input({ title: '单独 vertical', decoratorProps: { layout: 'vertical' } }),
  company: f.Input({ title: '单独 inline', decoratorProps: { layout: 'inline' } }),
  remark: f.Input({ title: '再来一个 vertical', decoratorProps: { layout: 'vertical' } }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} />
}

export default Demo
