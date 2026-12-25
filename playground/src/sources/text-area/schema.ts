import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    bordered: f.Switch({ componentProps: { defaultChecked: true } }),
    maxLength: f.InputNumber(),
    placeholder: f.Input(),
    autoSize: f.Switch(),
    showCount: f.Switch(),
  })
)
