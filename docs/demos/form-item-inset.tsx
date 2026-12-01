import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import type { Dayjs } from 'dayjs'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const cascaderOptions = [
  {
    label: '浙江',
    value: 'zhejiang',
    children: [{ label: '杭州', value: 'hangzhou' }],
  },
  {
    label: '江苏',
    value: 'jiangsu',
    children: [{ label: '南京', value: 'nanjing' }],
  },
]

const selectOptions = [
  { label: '选项一', value: 1 },
  { label: '选项二', value: 2 },
]

interface FormValues {
  input?: string
  textArea?: string
  password?: string
  inputNumber?: number
  datePicker?: Dayjs
  dateRangePicker?: Dayjs[]
  cascader?: string[]
  select?: 1 | 2
}

const schema = createSchema<FormValues>({
  input: f.Input({ title: 'Input' }),
  textArea: f.TextArea({ title: 'TextArea', componentProps: { rows: 2 } }),
  password: f.Password({ title: 'Password' }),
  inputNumber: f.InputNumber({ title: 'InputNumber' }),
  datePicker: f.DatePicker({ title: 'DatePicker' }),
  dateRangePicker: f.DateRangePicker({ title: 'RangePicker' }),
  cascader: f.Cascader({ title: 'Cascader', enum: cascaderOptions }),
  select: f.Select({ title: 'Select', enum: selectOptions }),
})

interface StatusFormValues {
  error?: string
  warning?: 1 | 2
  success?: Dayjs
  pending?: string[]
}

const statusSchema = createSchema<StatusFormValues>({
  error: f.Input({
    title: '错误态',
    decoratorProps: { feedbackStatus: 'error', feedbackText: '请输入合法内容' },
  }),
  warning: f.Select({
    title: '告警态',
    enum: selectOptions,
    decoratorProps: { feedbackStatus: 'warning', feedbackText: '该选项即将下线' },
  }),
  success: f.DatePicker({
    title: '成功态',
    decoratorProps: { feedbackStatus: 'success', feedbackText: '校验通过' },
  }),
  pending: f.Cascader({
    title: '校验中',
    enum: cascaderOptions,
    decoratorProps: { feedbackStatus: 'pending', feedbackText: '正在校验' },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [statusForm] = useState(() => createForm<StatusFormValues>())

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 16 }}>
        <div>
          <div style={{ marginBottom: 12, fontWeight: 600 }}>控件覆盖</div>
          <Form form={form} inset feedbackLayout="terse">
            <SchemaField schema={schema} />
          </Form>
        </div>
        <div>
          <div style={{ marginBottom: 12, fontWeight: 600 }}>反馈状态</div>
          <Form form={statusForm} inset feedbackLayout="terse">
            <SchemaField schema={statusSchema} />
          </Form>
        </div>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
