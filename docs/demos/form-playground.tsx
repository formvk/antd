import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema, observer } from '@formvk/react'
import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'
import { useEffect, useState } from 'react'

import { f } from '@/form-components'

type Layout = 'horizontal' | 'vertical' | 'inline'
type Size = 'small' | 'default' | 'large'
type Variant = 'outlined' | 'filled' | 'borderless' | 'underlined'
type Pattern = 'editable' | 'disabled' | 'readPretty'
type RequiredMarkValue = 'default' | 'optional' | 'hidden'
type FeedbackLayout = 'loose' | 'terse' | 'popover' | 'none'

interface FormValues {
  username?: string
  bio?: string
  password?: string
  age?: number
  email?: string
  mention?: string
  keyword?: string
  otp?: string
  role?: string
  tags?: string[]
  dept?: string
  region?: string[]
  birthday?: Dayjs
  period?: [Dayjs, Dayjs]
  time?: Dayjs
  timeRange?: [Dayjs, Dayjs]
  enabled?: boolean
  level?: number
  score?: number
  color?: string
  sizeType?: string
  hobbies?: string[]
  gender?: string
  members?: string[]
  attachment?: unknown[]
  users?: number[]
}

const roleOptions = [
  { label: '管理员', value: 'admin' },
  { label: '访客', value: 'guest' },
]

const deptTree = [
  { title: '研发部', value: 'dev', children: [{ title: '前端组', value: 'fe' }] },
  { title: '设计部', value: 'design' },
]

const regionOptions = [
  { label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz' }] },
  { label: '江苏', value: 'js', children: [{ label: '南京', value: 'nj' }] },
]

const memberOptions = ['1', '2', '3', '4'].map(value => ({
  label: `成员 ${value}`,
  value,
}))

const tableData = [
  { key: 1, name: 'Alice', age: 24 },
  { key: 2, name: 'Bob', age: 28 },
]

const schema = createSchema<FormValues>({
  username: f.Input({ title: 'Input' }),
  bio: f.TextArea({ title: 'TextArea', componentProps: { rows: 2 } }),
  password: f.Password({ title: 'Password' }),
  age: f.InputNumber({ title: 'InputNumber' }),
  email: f.AutoComplete({
    title: 'AutoComplete',
    enum: [
      { label: 'alice@example.com', value: 'alice@example.com' },
      { label: 'bob@example.com', value: 'bob@example.com' },
    ],
  }),
  mention: f.Mentions({
    title: 'Mentions',
    enum: [
      { label: 'Alice', value: 'alice' },
      { label: 'Bob', value: 'bob' },
    ],
  }),
  keyword: f.Search({ title: 'Input.Search' }),
  otp: f.OTP({ title: 'Input.OTP', componentProps: { length: 6 } }),
  role: f.Select({ title: 'Select', enum: roleOptions }),
  tags: f.Select({ title: 'Select[multiple]', enum: roleOptions, componentProps: { mode: 'multiple' } }),
  dept: f.TreeSelect({ title: 'TreeSelect', enum: deptTree }),
  region: f.Cascader({ title: 'Cascader', enum: regionOptions }),
  birthday: f.DatePicker({ title: 'DatePicker' }),
  period: f.DateRangePicker({ title: 'DateRangePicker' }),
  time: f.TimePicker({ title: 'TimePicker' }),
  timeRange: f.TimeRangePicker({ title: 'TimeRangePicker' }),
  enabled: f.Switch({ title: 'Switch' }),
  level: f.Slider({ title: 'Slider', componentProps: { min: 0, max: 100 } }),
  score: f.Rate({ title: 'Rate' }),
  color: f.ColorPicker({ title: 'ColorPicker', componentProps: { showText: true } }),
  sizeType: f.Segmented({
    title: 'Segmented',
    enum: [
      { label: '小', value: 'small' },
      { label: '中', value: 'medium' },
      { label: '大', value: 'large' },
    ],
  }),
  hobbies: f.CheckboxGroup({
    title: 'CheckboxGroup',
    enum: [
      { label: '阅读', value: 'read' },
      { label: '运动', value: 'sport' },
      { label: '音乐', value: 'music' },
    ],
  }),
  gender: f.RadioGroup({
    title: 'RadioGroup',
    enum: [
      { label: '男', value: 'male' },
      { label: '女', value: 'female' },
    ],
  }),
  members: f.Transfer({ title: 'Transfer', enum: memberOptions }),
  attachment: f.Upload({
    title: 'Upload',
    componentProps: { beforeUpload: () => false, textContent: '选择文件' },
  }),
  users: f.SelectTable(
    f.Object({
      name: f.Column({ title: '姓名' }),
      age: f.Column({ title: '年龄' }),
    }),
    {
      title: 'SelectTable',
      enum: tableData,
      componentProps: { filterOption: (keyword: string, option: any) => option.name.includes(keyword) },
    }
  ),
})

const initialValues: FormValues = {
  username: 'Alice',
  bio: 'Formily 爱好者',
  password: '123456',
  age: 28,
  email: 'alice@example.com',
  mention: '@alice',
  keyword: 'formily',
  otp: '123456',
  role: 'admin',
  tags: ['admin', 'guest'],
  dept: 'fe',
  region: ['zj', 'hz'],
  birthday: dayjs('1995-06-01'),
  period: [dayjs('2024-01-01'), dayjs('2024-12-31')],
  time: dayjs('2024-01-01 09:30:00'),
  timeRange: [dayjs('2024-01-01 09:30:00'), dayjs('2024-01-01 18:00:00')],
  enabled: true,
  level: 40,
  score: 4,
  color: '#1677ff',
  sizeType: 'medium',
  hobbies: ['read'],
  gender: 'female',
  members: ['1', '3'],
  attachment: [{ uid: '1', name: 'readme.md', status: 'done' }],
  users: [1],
}

interface PlaygroundConfig {
  layout?: Layout
  size?: Size
  variant?: Variant
  pattern?: Pattern
  requiredMark?: RequiredMarkValue
  labelAlign?: 'left' | 'right'
  labelWidth?: number | null
  wrapperWidth?: number | null
  colon?: boolean
  labelWrap?: boolean
  feedbackLayout?: FeedbackLayout
}

const initialConfig: PlaygroundConfig = {
  layout: 'vertical',
  size: 'default',
  variant: 'outlined',
  pattern: 'editable',
  requiredMark: 'default',
  labelAlign: 'right',
  labelWidth: 120,
  colon: true,
  labelWrap: false,
  feedbackLayout: 'loose',
}

const configSchema = createSchema<PlaygroundConfig>({
  layout: f.RadioGroup({
    title: 'layout',
    enum: [
      { label: 'horizontal', value: 'horizontal' },
      { label: 'vertical', value: 'vertical' },
      { label: 'inline', value: 'inline' },
    ],
    componentProps: { optionType: 'button', size: 'small' },
  }),
  size: f.RadioGroup({
    title: 'size',
    enum: [
      { label: 'small', value: 'small' },
      { label: 'default', value: 'default' },
      { label: 'large', value: 'large' },
    ],
    componentProps: { optionType: 'button', size: 'small' },
  }),
  variant: f.RadioGroup({
    title: 'variant',
    enum: [
      { label: 'outlined', value: 'outlined' },
      { label: 'filled', value: 'filled' },
      { label: 'borderless', value: 'borderless' },
      { label: 'underlined', value: 'underlined' },
    ],
    componentProps: { optionType: 'button', size: 'small' },
  }),
  pattern: f.RadioGroup({
    title: 'pattern',
    enum: [
      { label: 'editable', value: 'editable' },
      { label: 'disabled', value: 'disabled' },
      { label: 'readPretty', value: 'readPretty' },
    ],
    componentProps: { optionType: 'button', size: 'small' },
  }),
  requiredMark: f.RadioGroup({
    title: 'requiredMark',
    enum: [
      { label: '默认', value: 'default' },
      { label: 'optional', value: 'optional' },
      { label: '隐藏', value: 'hidden' },
    ],
    componentProps: { optionType: 'button', size: 'small' },
  }),
  labelAlign: f.RadioGroup({
    title: 'labelAlign',
    enum: [
      { label: 'left', value: 'left' },
      { label: 'right', value: 'right' },
    ],
    componentProps: { optionType: 'button', size: 'small' },
  }),
  labelWidth: f.InputNumber({
    title: 'labelWidth',
    componentProps: {
      min: 0,
      allowClear: true,
      placeholder: 'auto',
      style: { width: 100 },
    },
  }),
  wrapperWidth: f.InputNumber({
    title: 'wrapperWidth',
    componentProps: {
      min: 0,
      allowClear: true,
      placeholder: 'auto',
      style: { width: 100 },
    },
  }),
  colon: f.Switch({ title: 'colon' }),
  labelWrap: f.Switch({ title: 'labelWrap' }),
  feedbackLayout: f.RadioGroup({
    title: 'feedbackLayout',
    enum: [
      { label: 'loose', value: 'loose' },
      { label: 'terse', value: 'terse' },
      { label: 'popover', value: 'popover' },
      { label: 'none', value: 'none' },
    ],
    componentProps: { optionType: 'button', size: 'small' },
  }),
})

const Demo = observer(() => {
  const [configForm] = useState(() => createForm<PlaygroundConfig>({ values: initialConfig }))
  const [form] = useState(() => createForm<FormValues>({ values: initialValues }))
  const config = configForm.values

  useEffect(() => {
    form.setPattern(config.pattern ?? 'editable')
  }, [config.pattern, form])

  const requiredMark = config.requiredMark === 'optional' ? 'optional' : config.requiredMark !== 'hidden'

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ padding: 12, background: 'var(--vp-c-bg-soft)', borderRadius: 8 }}>
        <SchemaForm schema={configSchema} form={configForm} component="div" layout="inline" feedbackLayout="none" />
      </div>
      <SchemaForm
        schema={schema}
        form={form}
        layout={config.layout}
        size={config.size}
        variant={config.variant}
        requiredMark={requiredMark}
        colon={config.colon}
        labelAlign={config.labelAlign}
        labelWidth={config.labelWidth ?? undefined}
        wrapperWidth={config.wrapperWidth ?? undefined}
        labelWrap={config.labelWrap}
        feedbackLayout={config.feedbackLayout}
      />
    </div>
  )
})

export default Demo
