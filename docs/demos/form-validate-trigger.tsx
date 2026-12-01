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

const limitValidator = (value: string) => {
  if (value && value.length > 3) return '最多输入 3 个字符'
}

interface FormValues {
  blur?: string
  input?: string
}

const schema = createSchema<FormValues>({
  blur: f.Input({
    title: '失焦校验（onBlur）',
    validator: {
      triggerType: 'onBlur',
      validator: limitValidator,
    },
  }),
  input: f.Input({
    title: '输入即校验（onInput）',
    validator: limitValidator,
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ color: 'var(--vp-c-text-2, #666)' }}>
          两个输入框使用同一条校验规则，触发时机不同：上方失焦后校验，下方每次输入即校验。
        </div>
        <Form form={form} layout="vertical">
          <SchemaField schema={schema} />
        </Form>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
