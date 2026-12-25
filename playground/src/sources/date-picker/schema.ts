import { ValueInput } from '@formvk/designable-antd-settings'

import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    picker: f.Select({
      enum: ['time', 'date', 'month', 'year', 'quarter', 'decade'],
      componentProps: { defaultValue: 'date' },
    }),
    allowClear: f.Switch({ componentProps: { defaultChecked: true } }),
    autoFocus: f.Switch(),
    bordered: f.Switch({ componentProps: { defaultChecked: true } }),
    disabledTime: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    disabledDate: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    inputReadOnly: f.Switch(),
    placeholder: f.Input(),
    size: f.Select({
      enum: ['large', 'small', 'middle', { value: null }],
      componentProps: { defaultValue: 'middle' },
    }),
    format: f.Input({ componentProps: { placeholder: 'YYYY-MM-DD' } }),
    showNow: f.Switch(),
    showTime: f.Switch(),
    showToday: f.Switch(),
  })
)
