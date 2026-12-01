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

interface ProjectMember {
  name?: string
}

interface Project {
  name?: string
  members?: ProjectMember[]
}

interface FormValues {
  projects?: Project[]
}

const schema = createSchema<FormValues>({
  projects: f.ArrayCards(
    f.Object({
      index: f.Index(),
      name: f.Input({ title: '项目名', required: true }),
      members: f.ArrayItems(
        f.Object({
          name: f.Input({ title: '成员', required: true }),
          remove: f.Remove({ title: '移除' }),
        }),
        {
          properties: {
            add: f.Addition({ title: '添加成员' }),
          },
        }
      ),
      remove: f.Remove({ title: '删除项目' }),
    }),
    {
      properties: {
        add: f.Addition({ title: '新增项目' }),
      },
    }
  ),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        projects: [{ name: '表单引擎', members: [{ name: 'Alice' }, { name: 'Bob' }] }],
      },
    })
  )

  return (
    <OptionsProvider>
      <Form form={form} layout="vertical">
        <SchemaField schema={schema} />
      </Form>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
