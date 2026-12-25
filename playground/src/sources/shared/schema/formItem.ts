import { SizeInput } from '@formvk/designable-antd-settings'

import { f } from '../../../forms/components'

export const FormItem = f.Object({
  tooltip: f.Input(),
  addonBefore: f.Input(),
  addonAfter: f.Input(),
  labelCol: f.InputNumber(),
  wrapperCol: f.InputNumber(),
  labelWidth: f.Field({ component: SizeInput }),
  wrapperWidth: f.Field({ component: SizeInput }),
  colon: f.Switch({
    componentProps: {
      defaultChecked: true,
    },
  }),
  asterisk: f.Switch(),
  gridSpan: f.InputNumber(),
  feedbackLayout: f.Select({
    enum: ['loose', 'terse', 'popover', 'none', { value: null }],
    componentProps: {
      defaultValue: 'loose',
    },
  }),
  size: f.Select({
    enum: ['large', 'small', 'default', { value: null }],
    componentProps: {
      defaultValue: 'default',
    },
  }),
  layout: f.Select({
    enum: ['vertical', 'horizontal', 'inline', { value: null }],
    componentProps: {
      defaultValue: 'horizontal',
    },
  }),
  tooltipLayout: f.Select({
    enum: ['icon', 'text', { value: null }],
    componentProps: {
      defaultValue: 'icon',
    },
  }),
  labelAlign: f.Select({
    enum: ['left', 'right', { value: null }],
    componentProps: {
      defaultValue: 'right',
    },
  }),
  wrapperAlign: f.Select({
    enum: ['left', 'right', { value: null }],
    componentProps: {
      defaultValue: 'left',
    },
  }),
  labelWrap: f.Switch(),
  wrapperWrap: f.Switch(),
  fullness: f.Switch(),
  inset: f.Switch(),
  bordered: f.Switch({
    componentProps: {
      defaultChecked: true,
    },
  }),
})
