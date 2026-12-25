import { createVoidFieldSchema, f } from '../shared/schema'
import { formLayoutFields } from '../shared/schema/formLayoutFields'

export const schema = createVoidFieldSchema(f.Object({ ...formLayoutFields }))
