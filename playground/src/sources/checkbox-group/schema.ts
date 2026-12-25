import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    autoFocus: f.Switch(),
  })
)
