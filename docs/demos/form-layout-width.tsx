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

interface FormValues {
  normal?: string
  leftLabel?: string
  rightWrapper?: string
  fixed?: string
  noColon?: string
  longLabel?: string
  wrapperWrap?: ('apple' | 'banana' | 'cherry')[]
}

const schema = createSchema<FormValues>({
  normal: f.Input({ title: '默认布局' }),
  leftLabel: f.Input({ title: 'label 左对齐', decoratorProps: { labelAlign: 'left' } }),
  rightWrapper: f.Input({ title: '控件右对齐', decoratorProps: { wrapperAlign: 'right' } }),
  fixed: f.Input({ title: '固定宽度', decoratorProps: { labelWidth: 120, wrapperWidth: 260 } }),
  noColon: f.Input({ title: '隐藏冒号', decoratorProps: { colon: false } }),
  longLabel: f.Input({ title: '很长的 label 文本可以换行', decoratorProps: { labelWidth: 90, labelWrap: true } }),
  wrapperWrap: f.Select({
    title: '控件换行',
    decoratorProps: { wrapperWidth: 140, wrapperWrap: true },
    enum: [
      { label: '苹果', value: 'apple' },
      { label: '香蕉', value: 'banana' },
      { label: '樱桃', value: 'cherry' },
    ],
    componentProps: {
      mode: 'multiple',
    },
  }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return (
    <OptionsProvider>
      <Form
        form={form}
        layout="horizontal"
        labelAlign="right"
        wrapperAlign="left"
        colon
        labelWidth={100}
        wrapperWidth={220}
      >
        <SchemaField schema={schema} />
      </Form>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
