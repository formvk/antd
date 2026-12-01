import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { Button, Checkbox } from 'antd'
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
  nickname?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '姓名', required: true }),
  nickname: f.Input({ title: '昵称' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [required, setRequired] = useState(false)
  const [result, setResult] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="vertical">
          <SchemaField schema={schema} />
          <Checkbox
            checked={required}
            onChange={event => {
              const next = event.target.checked
              setRequired(next)
              // 动态修改字段的 required 状态并立即重新校验
              form.setFieldState('nickname', state => {
                state.required = next
              })
              form.validate('nickname').catch(() => {})
            }}
          >
            昵称必填
          </Checkbox>
          <Button
            style={{ marginTop: 12 }}
            type="primary"
            onClick={() => {
              form
                .validate()
                .then(() => setResult('校验通过'))
                .catch(() => setResult('校验失败，请检查字段'))
            }}
          >
            校验
          </Button>
        </Form>
        {result ? <div>{result}</div> : null}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
