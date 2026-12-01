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

  return (
    <OptionsProvider>
      <Form form={form} layout="vertical">
        <SchemaField schema={schema} />
      </Form>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
