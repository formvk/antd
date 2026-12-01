import { Reset, Submit, SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
  email?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true }),
  email: f.Input({ title: '邮箱' }),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: { username: 'alice', email: '' },
    })
  )
  const [result, setResult] = useState('')
  const [validate, setValidate] = useState(false)

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm schema={schema} form={form} layout="vertical">
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Submit>保存</Submit>
          {/* forceClear 清除值，validate 在重置后触发校验 */}
          <Reset
            forceClear
            validate={validate}
            onResetValidateSuccess={() => setResult('重置并校验成功')}
            onResetValidateFailed={() => setResult('重置后校验失败')}
          >
            重置
          </Reset>
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <input type="checkbox" checked={validate} onChange={event => setValidate(event.target.checked)} />
            validate
          </label>
        </div>
      </SchemaForm>
      {result && <div>{result}</div>}
    </div>
  )
}

export default Demo
