import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { connect, createForm, createSchema, createSchemaOptions, mapProps, SchemaField } from '@formvk/react'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

// 表单里存时间戳，控件需要 Dayjs：相当于 antd 的 getValueProps + normalize
const TimestampDatePicker = connect(
  DatePicker,
  mapProps(props => ({
    ...props,
    value: props.value ? dayjs(Number(props.value)) : undefined,
    onChange: (value: dayjs.Dayjs | null) => {
      props.onChange?.(value ? value.valueOf() : undefined)
    },
  }))
)

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { ...fieldComponents, TimestampDatePicker },
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface FormValues {
  date?: number
}

const schema = createSchema<FormValues>({
  date: f.TimestampDatePicker({ title: '日期（时间戳）', required: true }),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: { date: dayjs('2024-01-01').valueOf() },
    })
  )
  const [result, setResult] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} layout="vertical" onAutoSubmit={values => setResult(JSON.stringify(values))}>
          <SchemaField schema={schema} />
        </Form>
        {result ? (
          <pre
            style={{
              margin: 0,
              padding: 12,
              borderRadius: 6,
              background: 'var(--vp-c-bg-soft, #f5f5f5)',
              fontSize: 12,
            }}
          >
            {result}
          </pre>
        ) : null}
      </div>
    </OptionsProvider>
  )
}

export default withDemoTheme(Demo)
