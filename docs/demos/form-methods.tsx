import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { Button, Space } from 'antd'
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
  age?: number
  city?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true }),
  age: f.InputNumber({ title: '年龄', minimum: 18 }),
  city: f.Input({ title: '城市' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [output, setOutput] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="vertical">
          <SchemaField schema={schema} />
        </Form>
        <Space wrap>
          <Button onClick={() => form.setValues({ username: 'Alice', age: 28, city: '杭州' })}>setValues</Button>
          <Button onClick={() => setOutput(JSON.stringify(form.values, null, 2))}>读取 values</Button>
          <Button onClick={() => form.setValuesIn('city', '上海')}>setValuesIn</Button>
          <Button
            onClick={() =>
              form.setFieldState('username', state => {
                state.title = '账号'
              })
            }
          >
            setFieldState
          </Button>
          <Button
            onClick={() => {
              form
                .validate()
                .then(() => setOutput('校验通过'))
                .catch(() => setOutput('校验失败，错误已写入对应字段'))
            }}
          >
            validate
          </Button>
          <Button
            onClick={() => {
              form.reset()
              setOutput('已重置为初始值')
            }}
          >
            reset
          </Button>
        </Space>
        {output ? (
          <pre
            style={{
              margin: 0,
              padding: 12,
              borderRadius: 6,
              background: 'var(--vp-c-bg-soft, #f5f5f5)',
              fontSize: 12,
              whiteSpace: 'pre-wrap',
            }}
          >
            {output}
          </pre>
        ) : null}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
