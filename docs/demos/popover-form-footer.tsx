import { PopoverForm } from '@formvk/antd'
import { PopupModel } from '@formvk/models'
import { createSchema, observer, usePopup } from '@formvk/react'
import { Button, Space } from 'antd'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  username?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true }),
})

// 自定义操作区位于 PopupProvider 内，可直接读取当前弹窗模型
const CustomFooter = observer(() => {
  const popup = usePopup()

  const handleSubmit = async () => {
    try {
      await popup.onSubmit()
    } catch {
      // 校验失败时保持弹层开启
    }
  }

  return (
    <Space style={{ width: '100%', justifyContent: 'space-between' }}>
      <Button type="link" onClick={() => popup.close()}>
        稍后再说
      </Button>
      <Button type="primary" loading={popup.form.submitting} onClick={handleSubmit}>
        保存
      </Button>
    </Space>
  )
})

const Demo = () => {
  const [popup] = useState(() => new PopupModel(async () => true))

  return (
    <PopoverForm popup={popup} title="新增用户" schema={schema} footer={<CustomFooter />}>
      <Button type="primary" onClick={() => popup.open()}>
        新增用户
      </Button>
    </PopoverForm>
  )
}

export default Demo
