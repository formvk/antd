import { ValueInput } from '@formvk/designable-antd-settings'

import { createVoidFieldSchema, f } from '../shared/schema'

export const schema = createVoidFieldSchema(
  f.Object({
    method: f.RadioGroup({
      enum: ['push', 'unshift'],
      componentProps: { defaultValue: 'push', optionType: 'button' },
    }),
    defaultValue: f.Field({ component: ValueInput }),
  })
)
