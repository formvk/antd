import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/react'
import type { Dayjs } from 'dayjs'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const rangeValidator = (value: unknown) => {
  if (!Array.isArray(value) || value.length !== 2) return '请选择完整的时间范围'
}

interface FormValues {
  date?: Dayjs
  datetime?: Dayjs
  month?: Dayjs
  range?: Dayjs[]
  rangeTime?: Dayjs[]
  time?: Dayjs
}

const schema = createSchema<FormValues>({
  date: f.DatePicker({ title: 'DatePicker', required: true }),
  datetime: f.DatePicker({
    title: 'DatePicker[showTime]',
    required: true,
    componentProps: { showTime: true },
  }),
  month: f.DatePicker({ title: 'MonthPicker', required: true, componentProps: { picker: 'month' } }),
  range: f.DateRangePicker({ title: 'RangePicker', validator: rangeValidator }),
  rangeTime: f.TimeRangePicker({ title: 'RangePicker[showTime]', validator: rangeValidator }),
  time: f.TimePicker({ title: 'TimePicker', required: true }),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())
  const [result, setResult] = useState('')

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <Form form={form} labelCol={8} wrapperCol={12} onAutoSubmit={values => setResult(JSON.stringify(values))}>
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
              whiteSpace: 'pre-wrap',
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
