import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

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

  return (
    <OptionsProvider>
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
