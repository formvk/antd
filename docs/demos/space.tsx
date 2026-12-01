import { Form, Space, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import { Button } from 'antd'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface FormValues {
  name?: string
  email?: string
}

const schema = createSchema<FormValues>({
  name: f.Input({ title: '姓名' }),
  email: f.Input({ title: '邮箱' }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <OptionsProvider>
      <Form form={form} layout="vertical" spaceGap={24}>
        <SchemaField schema={schema} />
        {/* 未显式设置 size 时，Space 使用 FormLayout.spaceGap（下面设置为 24） */}
        <Space>
          <Button type="primary">默认间距</Button>
          <Button>跟随布局</Button>
        </Space>
        <Space size={4} style={{ marginTop: 12 }}>
          <Button>size 4</Button>
          <Button>size 4</Button>
        </Space>
        <Space size={32} style={{ marginTop: 12 }}>
          <Button>size 32</Button>
          <Button>size 32</Button>
        </Space>
      </Form>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
