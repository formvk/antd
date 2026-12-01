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
  single?: 'a' | 'b'
  multiple?: ('react' | 'vue' | 'angular')[]
  search?: 'hangzhou' | 'shanghai' | 'beijing'
}

const schema = createSchema<FormValues>({
  single: f.Select({
    title: '单选',
    enum: [
      { label: '选项一', value: 'a' },
      { label: '选项二', value: 'b' },
    ],
    componentProps: { allowClear: true, placeholder: '请选择' },
  }),
  multiple: f.Select({
    title: '多选',
    enum: [
      { label: 'React', value: 'react' },
      { label: 'Vue', value: 'vue' },
      { label: 'Angular', value: 'angular' },
    ],
    componentProps: {
      mode: 'multiple',
      allowClear: true,
    },
  }),
  search: f.Select({
    title: '可搜索',
    enum: [
      { label: '杭州', value: 'hangzhou' },
      { label: '上海', value: 'shanghai' },
      { label: '北京', value: 'beijing' },
    ],
    componentProps: {
      showSearch: true,
    },
  }),
})

const createInitialValues = (): FormValues => ({
  single: 'a',
  multiple: ['react', 'vue'],
  search: 'hangzhou',
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: createInitialValues() }))
  const [readPrettyForm] = useState(() =>
    createForm<FormValues>({ pattern: 'readPretty', values: createInitialValues() })
  )

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 16 }}>
        <Form form={form} layout="vertical">
          <SchemaField schema={schema} />
        </Form>
        <div>
          <div style={{ marginBottom: 12, fontWeight: 600 }}>阅读态（readPretty）</div>
          <Form form={readPrettyForm} layout="vertical" previewTextPlaceholder="—">
            <SchemaField schema={schema} />
          </Form>
        </div>
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
