import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { isField } from '@formvk/core'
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

const fieldIds: Record<string, string> = {
  username: 'scroll-to-username',
  bio: 'scroll-to-bio',
}

interface FormValues {
  username?: string
  occupation?: 'designer' | 'developer' | 'product-manager'
  motto?: string
  bio?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({
    title: '用户名',
    required: true,
    componentProps: { id: fieldIds.username },
  }),
  occupation: f.Select({
    title: '职业',
    enum: [
      { label: '设计师', value: 'designer' },
      { label: '开发者', value: 'developer' },
      { label: '产品经理', value: 'product-manager' },
    ],
  }),
  motto: f.TextArea({ title: '座右铭', componentProps: { rows: 3 } }),
  bio: f.TextArea({
    title: '个人简介',
    required: true,
    componentProps: { id: fieldIds.bio, rows: 5 },
  }),
})

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  const scrollToFirstError = () => {
    let first = ''
    form.query('*').forEach(field => {
      if (!first && isField(field) && field.selfErrors.length) {
        first = field.address.toString()
      }
    })
    if (first && fieldIds[first]) scrollTo(fieldIds[first])
  }

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Button style={{ justifySelf: 'start' }} onClick={() => scrollTo(fieldIds.bio)}>
          滚动到个人简介
        </Button>
        <div style={{ maxHeight: 320, overflow: 'auto', paddingRight: 8 }}>
          <Form
            form={form}
            labelCol={6}
            wrapperCol={14}
            onAutoSubmitFailed={() => requestAnimationFrame(scrollToFirstError)}
          >
            <SchemaField schema={schema} />
            <Button type="primary" htmlType="submit">
              提交
            </Button>
          </Form>
        </div>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
