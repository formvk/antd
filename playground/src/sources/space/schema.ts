import { createVoidFieldSchema, f } from '../shared/schema'

export const schema = createVoidFieldSchema(
  f.Object({
    align: f.Select({ enum: ['start', 'end', 'center', 'baseline'] }),
    direction: f.RadioGroup({
      enum: ['vertical', 'horizontal'],
      componentProps: { defaultValue: 'horizontal', optionType: 'button' },
    }),
    size: f.InputNumber({ componentProps: { defaultValue: 8 } }),
    split: f.Input(),
    wrap: f.Switch(),
  })
)
