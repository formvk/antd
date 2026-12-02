import { SchemaForm } from '@formvk/antd'
import type { Form as FormType } from '@formvk/core'
import { onFormValuesChange } from '@formvk/core'
import { createForm, createSchema, useFormEffects } from '@formvk/react'
import { useCallback, useState } from 'react'

import { f } from '@/form-components'

type FormValues = {
  username?: string
  profile?: {
    email?: string
  }
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true }),
  profile: f.Object({
    email: f.Input({ title: '邮箱', format: 'email' }),
  }),
})

interface IValuesSyncProps {
  onChange: (values: Record<string, unknown>) => void
}

// 把表单值同步到上层组件的 state
const ValuesSync = (props: IValuesSyncProps) => {
  const { onChange } = props
  const effects = useCallback(
    (form: FormType) => {
      onFormValuesChange(() => onChange(form.values))
    },
    [onChange]
  )
  useFormEffects(effects)
  return null
}

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        username: 'Ant Design',
        profile: { email: 'antd@example.com' },
      },
    })
  )
  const [values, setValues] = useState<Record<string, unknown>>(() => form.values)

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm schema={schema} form={form} layout="inline">
        <ValuesSync onChange={setValues} />
      </SchemaForm>
      <pre
        style={{
          margin: 0,
          padding: 12,
          borderRadius: 6,
          background: 'var(--vp-c-bg-soft, #f5f5f5)',
          fontSize: 12,
        }}
      >
        {JSON.stringify(values, null, 2)}
      </pre>
    </div>
  )
}

export default Demo
