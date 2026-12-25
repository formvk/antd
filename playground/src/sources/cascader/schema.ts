import { ValueInput } from '@formvk/designable-antd-settings'

import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    allowClear: f.Switch({ componentProps: { defaultChecked: true } }),
    changeOnSelect: f.Switch(),
    autoFocus: f.Switch(),
    bordered: f.Switch({ componentProps: { defaultChecked: true } }),
    displayRender: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    fieldNames: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    showSearch: f.Switch(),
    notFoundContent: f.Input({ componentProps: { defaultValue: 'Not Found' } }),
    placeholder: f.Input(),
    size: f.Select({
      enum: ['large', 'small', 'middle', { value: null }],
      componentProps: { defaultValue: 'middle' },
    }),
  })
)
