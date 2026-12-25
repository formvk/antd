import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    gridSpan: f.InputNumber({ componentProps: { defaultValue: 1 } }),
  })
)
