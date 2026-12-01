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
  default?: string
  left?: string
  width?: string
  auto?: string
  wrap?: string
}

const schema = createSchema<FormValues>({
  default: f.Input({
    title: '默认 label',
    decoratorProps: {
      addonBefore: <span style={{ color: 'var(--vp-c-brand-1, #1677ff)' }}>[前]</span>,
      addonAfter: <span style={{ color: 'var(--vp-c-brand-1, #1677ff)' }}>[后]</span>,
    },
  }),
  left: f.Input({
    title: 'label 左对齐',
    decoratorProps: { labelAlign: 'left' },
  }),
  width: f.Input({
    title: 'label 固定 160px',
    decoratorProps: { labelWidth: 160 },
  }),
  auto: f.Input({
    title: 'label 宽度 auto',
    decoratorProps: { labelWidth: 'auto' },
  }),
  wrap: f.Input({
    title: '这是一段很长很长且允许换行的 label',
    decoratorProps: { labelWidth: 100, labelWrap: true },
  }),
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
