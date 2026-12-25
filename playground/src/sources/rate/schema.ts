import { ValueInput } from '@formvk/designable-antd-settings'

import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    allowClear: f.Switch({ componentProps: { defaultChecked: true } }),
    count: f.InputNumber({ componentProps: { defaultValue: 5 } }),
    allowHalf: f.Switch(),
    tooltips: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    autoFocus: f.Switch(),
  })
)
