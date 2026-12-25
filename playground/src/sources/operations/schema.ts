import { createVoidFieldSchema, f } from '../shared/schema'

export const schema = createVoidFieldSchema(
  f.Object({
    title: f.Input(),
    align: f.RadioGroup({
      enum: ['left', 'right', 'center'],
      componentProps: { defaultValue: 'left', optionType: 'button' },
    }),
    colSpan: f.InputNumber(),
    width: f.InputNumber(),
    fixed: f.RadioGroup({ enum: ['left', 'right', false], componentProps: { optionType: 'button' } }),
  })
)
