import { PopoverForm } from '@formvk/antd'
import { PopupModel } from '@formvk/models'
import { createSchema } from '@formvk/react'
import { Button } from 'antd'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
  email?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true }),
  email: f.Input({ title: '邮箱', required: true }),
})

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const Demo = () => {
  const [result, setResult] = useState('')
  const [popup] = useState(
    () =>
      new PopupModel(async (values: Record<string, unknown>) => {
        await delay(400)
        setResult(`保存成功：${JSON.stringify(values)}`)
        return true
      })
  )

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <PopoverForm popup={popup} title="新增用户" schema={schema} trigger="click">
        <Button type="primary" onClick={() => popup.open()}>
          新增用户
        </Button>
      </PopoverForm>
      {result ? <div style={{ color: 'var(--vp-c-green-1, #389e0d)' }}>{result}</div> : null}
    </div>
  )
}

export default Demo
