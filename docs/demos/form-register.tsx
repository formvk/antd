import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { Button } from 'antd'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const residences = [
  {
    label: '浙江',
    value: 'zhejiang',
    children: [{ label: '杭州', value: 'hangzhou', children: [{ label: '西湖', value: 'xihu' }] }],
  },
  {
    label: '江苏',
    value: 'jiangsu',
    children: [{ label: '南京', value: 'nanjing', children: [{ label: '玄武', value: 'xuanwu' }] }],
  },
]

interface FormValues {
  email?: string
  password?: string
  confirm?: string
  nickname?: string
  residence?: string[]
  phone?: string
  website?: string
  intro?: string
  gender?: 'male' | 'female' | 'other'
  captcha?: string
  agreement?: boolean
}

const schema = createSchema<FormValues>({
  email: f.Input({ title: '邮箱', required: true, format: 'email' }),
  password: f.Password({ title: '密码', required: true }),
  confirm: f.Password({
    title: '确认密码',
    required: true,
    validator(value, _rule, ctx) {
      if (value && value !== ctx.form.values.password) return '两次输入的密码不一致'
    },
  }),
  nickname: f.Input({ title: '昵称', required: true }),
  residence: f.Cascader({ title: '居住地', required: true, enum: residences }),
  phone: f.Input({ title: '手机号', required: true, format: 'phone' }),
  website: f.Input({ title: '网站', componentProps: { placeholder: 'https://example.com' } }),
  intro: f.TextArea({
    title: '个人介绍',
    required: true,
    componentProps: { rows: 3, showCount: true, maxLength: 100 },
  }),
  gender: f.Select({
    title: '性别',
    required: true,
    enum: [
      { label: '男', value: 'male' },
      { label: '女', value: 'female' },
      { label: '其他', value: 'other' },
    ],
  }),
  captcha: f.Input({
    title: '验证码',
    required: true,
    decoratorProps: {
      extra: '需要先完成人机验证',
      addonAfter: <Button>获取验证码</Button>,
    },
  }),
  agreement: f.Checkbox({
    title: ' ',
    componentProps: { children: '我已阅读并同意相关协议' },
    validator: value => (value ? undefined : '请先同意协议'),
  }),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        residence: ['zhejiang', 'hangzhou', 'xihu'],
        gender: 'male',
      },
    })
  )
  const [result, setResult] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} labelCol={6} wrapperCol={14} onAutoSubmit={values => setResult(JSON.stringify(values))}>
          <SchemaField schema={schema} />
        </Form>
        {result ? (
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
            {result}
          </pre>
        ) : null}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
