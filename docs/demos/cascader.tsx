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

const options = [
  {
    label: '浙江',
    value: 'zhejiang',
    children: [
      { label: '杭州', value: 'hangzhou', children: [{ label: '西湖', value: 'xihu' }] },
      { label: '宁波', value: 'ningbo', children: [{ label: '鄞州', value: 'yinzhou' }] },
    ],
  },
  {
    label: '江苏',
    value: 'jiangsu',
    children: [{ label: '南京', value: 'nanjing', children: [{ label: '玄武', value: 'xuanwu' }] }],
  },
]

interface FormValues {
  basic?: string[]
  changeOnSelect?: string[]
  multiple?: string[][]
}

const schema = createSchema<FormValues>({
  basic: f.Cascader({ title: '级联选择', enum: options }),
  changeOnSelect: f.Cascader({
    title: '选择任意一级',
    enum: options,
    componentProps: { changeOnSelect: true },
  }),
  multiple: f.Cascader({
    title: '多选',
    enum: options,
    componentProps: { multiple: true, maxTagCount: 'responsive' },
  }),
})

const createInitialValues = () => ({
  basic: ['zhejiang', 'hangzhou', 'xihu'],
  changeOnSelect: ['zhejiang', 'hangzhou'],
  multiple: [['jiangsu', 'nanjing', 'xuanwu']],
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: createInitialValues() }))
  const [readPrettyForm] = useState(() =>
    createForm<FormValues>({ pattern: 'readPretty', values: createInitialValues() })
  )

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 16 }}>
        <Form form={form} layout="vertical">
          <SchemaField schema={schema} />
        </Form>
        <div>
          <div style={{ marginBottom: 12, fontWeight: 600 }}>阅读态（readPretty）</div>
          <Form form={readPrettyForm} layout="vertical" previewTextPlaceholder="—">
            <SchemaField schema={schema} />
          </Form>
        </div>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
