import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    bordered: f.Switch({ componentProps: { defaultChecked: true } }),
    showHeader: f.Switch({ componentProps: { defaultChecked: true } }),
    sticky: f.Switch(),
    size: f.Select({ enum: ['large', 'small', 'middle'], componentProps: { defaultValue: 'small' } }),
    tableLayout: f.RadioGroup({
      enum: ['auto', 'fixed'],
      componentProps: { defaultValue: 'auto', optionType: 'button' },
    }),
  })
)
