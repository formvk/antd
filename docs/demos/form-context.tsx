import { PopupForm, SchemaForm } from '@formvk/antd'
import { PopupModel } from '@formvk/models'
import { createForm, createSchema } from '@formvk/react'
import { Button, Space } from 'antd'
import { useState } from 'react'

import { f } from '@/form-components'

interface IUserValue {
  id: string
  name?: string
  age?: number
}

interface FormValues {
  group?: string
}

interface UserFormValues {
  name?: string
  age?: number
}

const mainSchema = createSchema<FormValues>({
  group: f.Input({ title: '分组名称', required: true }),
})

const userSchema = createSchema<UserFormValues>({
  name: f.Input({ title: '用户名', required: true }),
  age: f.InputNumber({ title: '年龄', required: true }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [users, setUsers] = useState<IUserValue[]>([])
  const [result, setResult] = useState('')
  // 弹窗表单提交后回写主表单所在页面的数据，实现多表单联动
  const [popup] = useState(
    () =>
      new PopupModel((values: Record<string, unknown>) => {
        setUsers(prev => [...prev, { ...(values as Omit<IUserValue, 'id'>), id: `${Date.now()}-${prev.length}` }])
        return Promise.resolve(true)
      })
  )

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm schema={mainSchema} form={form} onAutoSubmit={values => setResult(JSON.stringify(values))}>
        <Space>
          <Button type="primary" htmlType="submit">
            提交分组
          </Button>
          <Button onClick={() => popup.open()}>新增成员</Button>
        </Space>
      </SchemaForm>
      <div>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>成员列表</div>
        {users.length ? (
          users.map(user => <div key={user.id}>{`${user.name} - ${user.age}`}</div>)
        ) : (
          <div style={{ color: 'var(--vp-c-text-2, #666)' }}>暂无成员</div>
        )}
      </div>
      <PopupForm type="modal" popup={popup} title="新增成员" schema={userSchema} />
      {result ? <div>{`主表单提交：${result}`}</div> : null}
    </div>
  )
}

export default Demo
