import { ValueInput } from '@formvk/designable-antd-settings'

import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    decimalSeparator: f.Input(),
    precision: f.InputNumber(),
    max: f.InputNumber(),
    min: f.InputNumber(),
    step: f.InputNumber(),
    placeholder: f.Input(),
    size: f.Select({
      enum: ['large', 'small', 'middle', { value: null }],
      componentProps: { defaultValue: 'middle' },
    }),
    formatter: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    parser: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    stringMode: f.Switch(),
    bordered: f.Switch({ componentProps: { defaultChecked: true } }),
    keyboard: f.Switch({ componentProps: { defaultChecked: true } }),
  })
)
