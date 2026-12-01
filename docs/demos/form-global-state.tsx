import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import type { Form as FormType } from '@formvk/core'
import { onFormValuesChange } from '@formvk/core'
import { createForm, createSchema, createSchemaOptions, SchemaField, useFormEffects } from '@formvk/react'
import { useCallback, useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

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

// 把表单值同步到上层组件的 state
const ValuesSync = ({ onChange }: { onChange: (values: Record<string, unknown>) => void }) => {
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
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="inline">
          <SchemaField schema={schema} />
          <ValuesSync onChange={setValues} />
        </Form>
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
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
