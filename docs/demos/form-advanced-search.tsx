import { Form, Reset, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { Button, Space, theme } from 'antd'
import { useMemo, useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface FormValues {
  [key: string]: string | undefined
}

const createSearchSchema = (count: number) =>
  createSchema<FormValues>({
    grid: f.FormGrid({
      componentProps: {
        minWidth: 220,
        minColumns: 1,
        maxColumns: 3,
        colWrap: true,
      },
      properties: Object.fromEntries(
        Array.from({ length: count }, (_, index) => {
          const key = `field-${index}`
          const title = `字段 ${index}`
          return [
            key,
            index % 3 === 1
              ? f.Select({
                  title,
                  required: true,
                  enum: [
                    { label: '选项一', value: '1' },
                    { label: '选项二', value: '2' },
                  ],
                })
              : f.Input({ title, required: true }),
          ]
        })
      ),
    }),
  })

const Demo = () => {
  const { token } = theme.useToken()
  const [form] = useState(() => createForm<FormValues>())
  const [expand, setExpand] = useState(false)
  const [result, setResult] = useState('')
  const schema = useMemo(() => createSearchSchema(expand ? 10 : 6), [expand])

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 16 }}>
        <Form
          form={form}
          onAutoSubmit={values => setResult(JSON.stringify(values))}
          style={{
            background: token.colorFillAlter,
            borderRadius: token.borderRadiusLG,
            padding: 24,
          }}
        >
          <SchemaField schema={schema} />
          <div style={{ textAlign: 'end' }}>
            <Space>
              <Submit>搜索</Submit>
              <Reset>清空</Reset>
              <Button type="link" onClick={() => setExpand(!expand)}>
                {expand ? '收起' : '展开'}
              </Button>
            </Space>
          </div>
        </Form>
        <div
          style={{
            lineHeight: '120px',
            textAlign: 'center',
            background: token.colorFillAlter,
            borderRadius: token.borderRadiusLG,
          }}
        >
          {result ? `搜索条件：${result}` : '搜索结果列表'}
        </div>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
