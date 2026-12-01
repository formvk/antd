import { Form, Reset, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { Space } from 'antd'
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
  email?: string
  age?: number
  tags?: string[]
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true, maxLength: 10 }),
  // 规则上的额外字段都会进入插值上下文，等价于 antd 的 messageVariables
  nickname: f.Input({
    title: '昵称',
    validator: [
      { required: true, message: '{{label}}不能为空', label: '昵称（对外展示）' },
      { minLength: 3, message: '{{label}}至少 {{minLength}} 个字符', label: '昵称（对外展示）' },
    ],
  }),
  email: f.Input({ title: '邮箱', required: true, format: 'email' }),
  age: f.InputNumber({
    title: '年龄',
    minimum: 18,
    maximum: 60,
    componentProps: { style: { width: '100%' } },
  }),
  tags: f.Select({
    title: '标签',
    enum: [
      { label: 'React', value: 'react' },
      { label: 'Vue', value: 'vue' },
      { label: 'Angular', value: 'angular' },
    ],
    maxItems: 2,
    componentProps: { mode: 'multiple' },
  }),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      // 按规则 key 覆盖当前语言的全局文案，未命中的 key 自动回退
      validateMessages: {
        required: '请填写{{title}}',
        email: '请输入有效的邮箱地址',
        maxLength: '{{title}}最多输入 {{maxLength}} 个字符',
        minimum: '不能小于 {{minimum}}',
        maximum: '不能大于 {{maximum}}',
        maxItems: '最多选择 {{maxItems}} 项',
      },
    })
  )

  return (
    <OptionsProvider>
      <Form form={form} labelCol={6} wrapperCol={14}>
        <SchemaField schema={schema} />
        <Space>
          <Submit>提交</Submit>
          <Reset>重置</Reset>
        </Space>
      </Form>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
