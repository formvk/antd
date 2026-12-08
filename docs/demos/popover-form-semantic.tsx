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

const Demo = () => {
  const [popup] = useState(() => new PopupModel(async () => true))

  return (
    <PopoverForm
      popup={popup}
      title="新增用户"
      schema={schema}
      classNames={{
        footer: 'demo-popover-footer',
      }}
      styles={{
        content: { width: 320 },
        footer: { paddingTop: 8, borderTop: '1px solid #f0f0f0' },
      }}
    >
      <Button type="primary" onClick={() => popup.open()}>
        新增用户
      </Button>
    </PopoverForm>
  )
}

export default Demo
