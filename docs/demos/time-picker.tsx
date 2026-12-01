import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import type { Dayjs } from 'dayjs'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  basic?: Dayjs | string
  format?: Dayjs | string
  step?: Dayjs | string
  range?: (Dayjs | string)[]
}

const schema = createSchema<FormValues>({
  basic: f.TimePicker({ title: '时间' }),
  format: f.TimePicker({ title: '自定义格式', componentProps: { format: 'HH:mm' } }),
  step: f.TimePicker({ title: '步长 15 分钟', componentProps: { minuteStep: 15 } }),
  range: f.TimeRangePicker({ title: '时间范围' }),
})

const createInitialValues = () => ({
  basic: '10:30:00',
  format: '10:30',
  step: '10:45:00',
  range: ['09:00:00', '18:00:00'],
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: createInitialValues() }))
  const [readPrettyForm] = useState(() =>
    createForm<FormValues>({ pattern: 'readPretty', values: createInitialValues() })
  )

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <SchemaForm schema={schema} form={form} layout="vertical" />
      <div>
        <div style={{ marginBottom: 12, fontWeight: 600 }}>阅读态（readPretty）</div>
        <SchemaForm schema={schema} form={readPrettyForm} layout="vertical" previewTextPlaceholder="—" />
      </div>
    </div>
  )
}

export default Demo
