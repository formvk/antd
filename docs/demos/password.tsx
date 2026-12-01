import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  password?: string
  confirm?: string
}

const schema = createSchema<FormValues>({
  password: f.Password({
    title: '密码',
    required: true,
    // checkStrength 开启密码强度条
    componentProps: { checkStrength: true, placeholder: '请输入密码' },
  }),
  confirm: f.Password({
    title: '确认密码',
    required: true,
    componentProps: { checkStrength: false, placeholder: '再次输入密码' },
    validator(value, _rule, ctx) {
      if (value !== ctx.form.values.password) return '两次输入的密码不一致'
    },
  }),
})

const createInitialValues = () => ({
  password: 'Formvk@2026',
  confirm: 'Formvk@2026',
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: createInitialValues() }))
  const [readPrettyForm] = useState(() =>
    createForm<FormValues>({ pattern: 'readPretty', values: createInitialValues() })
  )

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <SchemaForm schema={schema} form={form} layout="vertical" />
      <div>
        <div style={{ marginBottom: 12, fontWeight: 600 }}>阅读态（readPretty）</div>
        <SchemaForm schema={schema} form={readPrettyForm} layout="vertical" previewTextPlaceholder="—" />
      </div>
    </div>
  )
}

export default Demo
