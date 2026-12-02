import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

let seed = 0

const createRecordId = () => `member-copy-${Date.now()}-${++seed}`

interface MemberValues {
  id?: string
  name?: string
  email?: string
}

interface FormValues {
  members?: MemberValues[]
}

const schema = createSchema<FormValues>({
  members: f.ArrayCards(
    f.Object({
      // 业务主键不参与展示，只作为数组项 key
      id: f.Input({ hidden: true }),
      index: f.Index(),
      name: f.Input({ title: '姓名', required: true }),
      email: f.Input({ title: '邮箱' }),
      copy: f.Copy({
        content: '复制',
        componentProps: {
          // 复制时为副本生成新的业务 id
          copyRecord: record => ({ ...record, id: createRecordId() }),
        },
      }),
      moveUp: f.MoveUp(),
      moveDown: f.MoveDown(),
      remove: f.Remove(),
    }),
    {
      // 用业务 id 作为数组项的稳定 key
      recordKey: 'id',
      properties: {
        add: f.Addition({ content: '新增成员' }),
      },
    }
  ),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        members: Array.from({ length: 6 }, (_, index) => ({
          id: `member-${index + 1}`,
          name: `成员 ${index + 1}`,
          email: `member${index + 1}@example.com`,
        })),
      },
    })
  )

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
