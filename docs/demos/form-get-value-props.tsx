import { SchemaForm } from '@formvk/antd'
import { connect, createForm, createSchema, mapProps } from '@formvk/react'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
import { useState } from 'react'

import { f } from '@/form-components'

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

interface FormValues {
  date?: number
}

const schema = createSchema<FormValues>({
  // 自定义控件直接以组件引用方式接入，无需额外注册
  date: f.Field({ title: '日期（时间戳）', required: true, component: TimestampDatePicker }),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: { date: dayjs('2024-01-01').valueOf() },
    })
  )
  const [result, setResult] = useState('')

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <SchemaForm
        schema={schema}
        form={form}
        layout="vertical"
        onAutoSubmit={values => setResult(JSON.stringify(values))}
      />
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
  )
}

export default Demo
