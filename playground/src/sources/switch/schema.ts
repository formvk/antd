import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    autoFocus: f.Switch(),
    size: f.Select({ enum: ['large', 'small', 'default', ''], componentProps: { defaultValue: 'default' } }),
  })
)
