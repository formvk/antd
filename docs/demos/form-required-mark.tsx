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

// $self.required 保证只有必填字段显示星号，requiredMark 控制整体是否展示
const asterisk = '{{$values.requiredMark ? $self.required : false}}'

interface FormValues {
  requiredMark?: boolean
  username?: string
  nickname?: string
}

const schema = createSchema<FormValues>({
  requiredMark: f.RadioGroup({
    title: '必选样式',
    enum: [
      { label: '默认', value: true },
      { label: '隐藏星号', value: false },
    ],
    componentProps: { optionType: 'button' },
  }),
  username: f.Input({
    title: '用户名',
    required: true,
    decoratorProps: { asterisk, tooltip: '这是必填字段' },
  }),
  nickname: f.Input({
    title: '昵称',
    decoratorProps: { asterisk, tooltip: '这是可选字段' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: { requiredMark: true } }))

  return (
    <OptionsProvider>
      <Form form={form} layout="vertical">
        <SchemaField schema={schema} />
      </Form>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
