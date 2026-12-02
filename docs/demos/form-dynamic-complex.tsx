import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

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
          remove: f.Remove({ content: '移除' }),
        }),
        {
          properties: {
            add: f.Addition({ content: '添加成员' }),
          },
        }
      ),
      remove: f.Remove({ content: '删除项目' }),
    }),
    {
      properties: {
        add: f.Addition({ content: '新增项目' }),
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

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
