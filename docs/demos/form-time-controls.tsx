import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import type { Dayjs } from 'dayjs'
import { useState } from 'react'

import { DemoOutput, f } from '@/form-components'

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
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm
        schema={schema}
        form={form}
        labelCol={8}
        wrapperCol={12}
        onAutoSubmit={values => setResult(JSON.stringify(values))}
      />
      {result ? <DemoOutput>{result}</DemoOutput> : null}
    </div>
  )
}

export default Demo
