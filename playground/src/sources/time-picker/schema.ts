import { ValueInput } from '@formvk/designable-antd-settings'

import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    allowClear: f.Switch({ componentProps: { defaultChecked: true } }),
    autoFocus: f.Switch(),
    bordered: f.Switch({ componentProps: { defaultChecked: true } }),
    clearText: f.Input(),
    disabledHours: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    disabledMinutes: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    disabledSeconds: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    hideDisabledOptions: f.Switch(),
    inputReadOnly: f.Switch(),
    showNow: f.Switch(),
    use12Hours: f.Switch(),
    hourStep: f.InputNumber({ componentProps: { defaultValue: 1 } }),
    minuteStep: f.InputNumber({ componentProps: { defaultValue: 1 } }),
    secondStep: f.InputNumber({ componentProps: { defaultValue: 1 } }),
    placeholder: f.Input(),
    size: f.Select({ enum: ['large', 'small', 'middle', { value: null }] }),
    format: f.Input({ componentProps: { placeholder: 'YYYY-MM-DD' } }),
  })
)
