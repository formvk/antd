import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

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
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 24 }}>
        <div>
          <div style={{ marginBottom: 12, fontWeight: 600 }}>first（默认）：越界项复用第一个 schema</div>
          <Form form={firstForm}>
            <SchemaField schema={firstSchema} />
          </Form>
        </div>
        <div>
          <div style={{ marginBottom: 12, fontWeight: 600 }}>loop：越界项按索引循环，姓名 / 邮箱交替</div>
          <Form form={loopForm}>
            <SchemaField schema={loopSchema} />
          </Form>
        </div>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
