import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

interface UserValues {
  name?: string
  email?: string
}

interface FormValues {
  users?: UserValues[]
}

const tuple = () => [f.Object({ name: f.Input({ title: '姓名' }) }), f.Object({ email: f.Input({ title: '邮箱' }) })]

const createUsersSchema = (itemSchemaMode?: 'first' | 'loop') =>
  createSchema<FormValues>({
    users: f.ArrayCards(tuple(), {
      componentProps: itemSchemaMode ? { itemSchemaMode } : undefined,
    }),
  })

const firstSchema = createUsersSchema()
const loopSchema = createUsersSchema('loop')

/** 4 条数据、2 个元素的元组，索引 2 起越界 */
const createValues = () => ({
  users: [{ name: 'Alice' }, { email: 'bob@example.com' }, { name: 'Carol' }, { email: 'dave@example.com' }],
})

const Demo = () => {
  const [firstForm] = useState(() => createForm<FormValues>({ values: createValues() }))
  const [loopForm] = useState(() => createForm<FormValues>({ values: createValues() }))

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <div>
        <div style={{ marginBottom: 12, fontWeight: 600 }}>first（默认）：越界项复用第一个 schema</div>
        <SchemaForm schema={firstSchema} form={firstForm} />
      </div>
      <div>
        <div style={{ marginBottom: 12, fontWeight: 600 }}>loop：越界项按索引循环，姓名 / 邮箱交替</div>
        <SchemaForm schema={loopSchema} form={loopForm} />
      </div>
    </div>
  )
}

export default Demo
