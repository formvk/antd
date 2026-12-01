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

interface FormValues {
  password?: string
  confirm?: string
}

const schema = createSchema<FormValues>({
  password: f.Password({ title: '密码', required: true }),
  confirm: f.Password({
    title: '确认密码',
    required: true,
    // ctx.form 可读取整表值，实现跨字段校验
    validator(value, _rule, ctx) {
      if (value && value !== ctx.form.values.password) return '两次输入的密码不一致'
    },
    // 密码变化时重新校验确认密码，对应 antd 的 dependencies
    reactions: [
      field => {
        const password = field.query('.password').value()
        if (field.value || password) {
          field.validate().catch(() => {})
        }
      },
    ],
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ color: 'var(--vp-c-text-2, #666)' }}>
          先修改确认密码，再修改密码，观察确认密码的校验反馈随依赖字段更新。
        </div>
        <Form form={form} layout="vertical">
          <SchemaField schema={schema} />
        </Form>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
