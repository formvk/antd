import { ValueInput } from '@formvk/designable-antd-settings'

import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    mode: f.RadioGroup({
      enum: ['multiple', 'tags', { value: null }],
      componentProps: { defaultValue: null, optionType: 'button' },
    }),
    allowClear: f.Switch(),
    autoClearSearchValue: f.Switch({ componentProps: { defaultChecked: true } }),
    dropdownMatchSelectWidth: f.Switch({ componentProps: { defaultChecked: true } }),
    autoFocus: f.Switch(),
    bordered: f.Switch({ componentProps: { defaultChecked: true } }),
    defaultActiveFirstOption: f.Switch({ componentProps: { defaultChecked: true } }),
    defaultOpen: f.Switch(),
    labelInValue: f.Switch(),
    showArrow: f.Switch(),
    showSearch: f.Switch(),
    virtual: f.Switch({ componentProps: { defaultValue: true } }),
    filterOption: f.Field({ component: ValueInput, componentProps: { include: ['BOOLEAN', 'EXPRESSION'] } }),
    filterSort: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    listHeight: f.InputNumber({ componentProps: { defaultValue: 256 } }),
    maxTagCount: f.InputNumber(),
    maxTagPlaceholder: f.Input(),
    maxTagTextLength: f.InputNumber(),
    notFoundContent: f.Input({ componentProps: { defaultValue: 'Not Found' } }),
    placeholder: f.Input(),
    size: f.Select({
      enum: ['large', 'small', 'middle', { value: null }],
      componentProps: { defaultValue: 'middle' },
    }),
  })
)
