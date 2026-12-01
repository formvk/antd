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
  username?: string
  email?: string
  mobile?: string
  x?: string
  y?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名' }),
  email: f.Input({ title: '邮箱' }),
  mobile: f.Input({ title: '手机号' }),
  x: f.Input({ title: 'X 坐标' }),
  y: f.Input({ title: 'Y 坐标' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <OptionsProvider>
      <Form form={form} labelCol={4} wrapperCol={8} layout="horizontal">
        <SchemaField schema={schema} />
      </Form>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
