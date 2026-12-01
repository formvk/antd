import { Reset, SchemaForm } from '@formvk/antd'
import type { Form as FormType } from '@formvk/core'
import { onFormValuesChange } from '@formvk/core'
import { createForm, createSchema, useFormEffects } from '@formvk/react'
import { Button, Space } from 'antd'
import { useCallback, useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  name?: string
  age?: number
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名', required: true }),
  age: f.InputNumber({ title: '年龄', required: true }),
})

// 放在 Form 内部才能通过上下文拿到表单实例
const ValidateSubmit = () => {
  const [submittable, setSubmittable] = useState(false)
  const effects = useCallback((form: FormType) => {
    onFormValuesChange(() => {
      form
        .validate()
        .then(() => setSubmittable(true))
        .catch(() => setSubmittable(false))
    })
  }, [])
  useFormEffects(effects)

  return (
    <Button type="primary" htmlType="submit" disabled={!submittable}>
      提交
    </Button>
  )
}

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [result, setResult] = useState('')

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm schema={schema} form={form} layout="vertical" onAutoSubmit={() => setResult('提交成功')}>
        <Space>
          <ValidateSubmit />
          <Reset>重置</Reset>
        </Space>
      </SchemaForm>
      {result ? <div style={{ color: 'var(--vp-c-green-1, #389e0d)' }}>{result}</div> : null}
    </div>
  )
}

export default Demo
