import { ValueInput } from '@formvk/designable-antd-settings'

import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    minWidth: f.InputNumber({ componentProps: { defaultValue: 100 } }),
    maxWidth: f.InputNumber(),
    minColumns: f.InputNumber({ componentProps: { defaultValue: 0 } }),
    maxColumns: f.InputNumber(),
    breakpoints: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    columnGap: f.InputNumber({ componentProps: { defaultValue: 10 } }),
    rowGap: f.InputNumber({ componentProps: { defaultValue: 5 } }),
    colWrap: f.Switch({ componentProps: { defaultChecked: true } }),
    strictAutoFit: f.Switch({ componentProps: { defaultChecked: true } }),
  })
)
