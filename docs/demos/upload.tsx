import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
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
  basic?: unknown[]
  dragger?: unknown[]
  multiple?: unknown[]
  picture?: unknown[]
}

const schema = createSchema<FormValues>({
  basic: f.Upload({
    title: '基础上传',
    componentProps: {
      // beforeUpload 返回 false 仅收集文件，不发起上传请求
      beforeUpload: () => false,
      textContent: '选择文件',
    },
  }),
  dragger: f.UploadDragger({
    title: '拖拽上传',
    componentProps: {
      beforeUpload: () => false,
      textContent: '点击或拖拽文件到此区域',
    },
  }),
  multiple: f.Upload({
    title: '多文件 + 限制数量',
    componentProps: {
      beforeUpload: () => false,
      multiple: true,
      maxCount: 3,
      textContent: '最多 3 个文件',
    },
  }),
  picture: f.Upload({
    title: '图片卡片',
    componentProps: {
      beforeUpload: () => false,
      listType: 'picture-card',
      children: <Button type="text">+</Button>,
    },
  }),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        basic: [{ uid: '1', name: 'readme.md', status: 'done' }],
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
