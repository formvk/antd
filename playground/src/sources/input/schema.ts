import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    addonBefore: f.Input(),
    addonAfter: f.Input(),
    prefix: f.Input(),
    suffix: f.Input(),
    allowClear: f.Switch(),
    bordered: f.Switch({ componentProps: { defaultChecked: true } }),
    maxLength: f.InputNumber(),
    placeholder: f.Input(),
    size: f.Select({
      enum: ['large', 'small', 'middle', { value: null }],
      componentProps: { defaultValue: 'middle' },
    }),
  })
)
