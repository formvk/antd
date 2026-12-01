import { Form, Reset, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import type { Form as FormType } from '@formvk/core'
import { onFormValuesChange } from '@formvk/core'
import { createForm, createSchema, createSchemaOptions, SchemaField, useFormEffects } from '@formvk/react'
import { Button, Space } from 'antd'
import { useCallback, useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface FormValues {
  name?: string
  age?: number
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名', required: true }),
  age: f.InputNumber({ title: '年龄', required: true }),
})

// 放在 Form 内部才能通过上下文拿到表单实例
const ValidateSubmit = () => {
  const [submittable, setSubmittable] = useState(false)
  const effects = useCallback((form: FormType) => {
    onFormValuesChange(() => {
      form
        .validate()
        .then(() => setSubmittable(true))
        .catch(() => setSubmittable(false))
    })
  }, [])
  useFormEffects(effects)

  return (
    <Button type="primary" htmlType="submit" disabled={!submittable}>
      提交
    </Button>
  )
}

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [result, setResult] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="vertical" onAutoSubmit={() => setResult('提交成功')}>
          <SchemaField schema={schema} />
          <Space>
            <ValidateSubmit />
            <Reset>重置</Reset>
          </Space>
        </Form>
        {result ? <div style={{ color: 'var(--vp-c-green-1, #389e0d)' }}>{result}</div> : null}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
