import { ValueInput } from '@formvk/designable-antd-settings'

import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    allowClear: f.Switch(),
    dots: f.Switch({ title: '显示断点刻度' }),
    range: f.Switch({ title: '范围选择' }),
    reverse: f.Switch({ title: '反向' }),
    vertical: f.Switch(),
    tooltipVisible: f.Switch(),
    tooltipPlacement: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    marks: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    max: f.InputNumber({ componentProps: { defaultValue: 100 } }),
    min: f.InputNumber({ componentProps: { defaultValue: 0 } }),
    step: f.InputNumber({ componentProps: { defaultValue: 1 } }),
  })
)
