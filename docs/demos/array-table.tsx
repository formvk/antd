import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface UserValues {
  name?: string
  email?: string
  age?: number
}

interface FormValues {
  users?: UserValues[]
}

const schema = createSchema<FormValues>({
  users: f.ArrayTable(
    f.Object({
      name: f.Column({
        title: '姓名',
        componentProps: { width: 180 },
        properties: { name: f.Input({ required: true }) },
      }),
      email: f.Column({
        title: '邮箱',
        componentProps: { width: 240 },
        properties: { email: f.Input() },
      }),
      age: f.Column({
        title: '年龄',
        componentProps: { width: 120 },
        properties: { age: f.Input() },
      }),
      actions: f.Column({
        title: '操作',
        componentProps: { width: 160, fixed: 'right' },
        properties: {
          action: f.FormItem({
            properties: {
              remove: f.Remove({ content: '删除' }),
              up: f.MoveUp(),
              down: f.MoveDown(),
            },
          }),
        },
      }),
    }),
    {
      componentProps: {
        // 分页由 ArrayTable 自行接管
        pagination: { pageSize: 2 },
      },
      properties: {
        add: f.ArrayTableAddition({ content: '新增一行' }),
      },
    }
  ),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        users: [
          { name: 'Alice', email: 'alice@example.com', age: 24 },
          { name: 'Bob', email: 'bob@example.com', age: 28 },
          { name: 'Carol', email: 'carol@example.com', age: 31 },
        ],
      },
    })
  )

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
