import { ValueInput } from '@formvk/designable-antd-settings'

import { createFieldSchema, f } from '../shared/schema'

export const schema = createFieldSchema(
  f.Object({
    allowClear: f.Switch(),
    autoClearSearchValue: f.Switch({ componentProps: { defaultChecked: true } }),
    autoFocus: f.Switch(),
    bordered: f.Switch({ componentProps: { defaultChecked: true } }),
    labelInValue: f.Switch(),
    showArrow: f.Switch(),
    showSearch: f.Switch(),
    virtual: f.Switch({ componentProps: { defaultChecked: true } }),
    treeCheckable: f.Switch(),
    treeDefaultExpandAll: f.Switch(),
    dropdownMatchSelectWidth: f.Switch({ componentProps: { defaultChecked: true } }),
    showCheckedStrategy: f.Select({
      enum: ['SHOW_ALL', 'SHOW_PARENT', 'SHOW_CHILD'],
      componentProps: { defaultValue: 'SHOW_CHILD' },
    }),
    treeDefaultExpandedKeys: f.Field({ component: ValueInput, componentProps: { include: ['EXPRESSION'] } }),
    treeNodeFilterProp: f.Input(),
    treeNodeLabelProp: f.Input(),
    filterTreeNode: f.Field({ component: ValueInput, componentProps: { include: ['BOOLEAN', 'EXPRESSION'] } }),
    treeDataSimpleMode: f.Field({ component: ValueInput, componentProps: { include: ['BOOLEAN', 'EXPRESSION'] } }),
    listHeight: f.InputNumber({ componentProps: { defaultValue: 256 } }),
    placeholder: f.Input(),
    size: f.Select({
      enum: ['large', 'small', 'middle', { value: null }],
      componentProps: { defaultValue: 'middle' },
    }),
  })
)
