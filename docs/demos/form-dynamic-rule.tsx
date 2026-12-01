import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { Button, Checkbox } from 'antd'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
  nickname?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '姓名', required: true }),
  nickname: f.Input({ title: '昵称' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [required, setRequired] = useState(false)
  const [result, setResult] = useState('')

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm schema={schema} form={form} layout="vertical">
        <Checkbox
          checked={required}
          onChange={event => {
            const next = event.target.checked
            setRequired(next)
            // 动态修改字段的 required 状态并立即重新校验
            form.setFieldState('nickname', state => {
              state.required = next
            })
            form.validate('nickname').catch(() => {})
          }}
        >
          昵称必填
        </Checkbox>
        <Button
          style={{ marginTop: 12 }}
          type="primary"
          onClick={() => {
            form
              .validate()
              .then(() => setResult('校验通过'))
              .catch(() => setResult('校验失败，请检查字段'))
          }}
        >
          校验
        </Button>
      </SchemaForm>
      {result ? <div>{result}</div> : null}
    </div>
  )
}

export default Demo
