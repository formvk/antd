import { Form, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

interface FormValues {
  username?: string
  age?: number
}

const schema = createSchema<FormValues>({
  username: f.Input({
    title: '用户名',
    required: true,
    validator: {
      triggerType: 'onBlur',
      async validator(value: string) {
        if (!value || value !== 'admin') return
        await delay(300)
        return '用户名已被占用'
      },
    },
  }),
  age: f.InputNumber({
    title: '年龄',
    validator(value: number) {
      if (value != null && value < 18) {
        return { type: 'warning', message: '未成年需要监护人确认' }
      }
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [result, setResult] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="vertical" onAutoSubmit={values => setResult(`提交成功：${JSON.stringify(values)}`)}>
          <SchemaField schema={schema} />
          <Submit>提交</Submit>
        </Form>
        {result ? <div style={{ color: 'var(--vp-c-green-1, #389e0d)' }}>{result}</div> : null}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
