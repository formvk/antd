import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import type { Dayjs } from 'dayjs'
import { useState } from 'react'

import { f } from '@/form-components'

interface FormValues {
  date?: Dayjs | string
  month?: Dayjs | string
  year?: Dayjs | string
  datetime?: Dayjs | string
  format?: Dayjs | string
  range?: (Dayjs | string)[]
}

const schema = createSchema<FormValues>({
  date: f.DatePicker({ title: '日期', componentProps: { style: { width: '100%' } } }),
  month: f.DatePicker({ title: '月份', componentProps: { picker: 'month' } }),
  year: f.DatePicker({ title: '年份', componentProps: { picker: 'year' } }),
  datetime: f.DatePicker({ title: '日期时间', componentProps: { showTime: true } }),
  format: f.DatePicker({ title: '自定义格式', componentProps: { format: 'DD/MM/YYYY' } }),
  range: f.DateRangePicker({ title: '日期范围' }),
})

const createInitialValues = () => ({
  date: '2026-11-17',
  month: '2026-11',
  year: '2026',
  datetime: '2026-11-17 10:30:00',
  format: '17/11/2026',
  range: ['2026-11-01', '2026-11-17'],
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
