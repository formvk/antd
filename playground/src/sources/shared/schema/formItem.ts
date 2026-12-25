import { f } from '../../../forms/components'
import { formItemLayoutFields } from './formLayoutFields'

export const FormItem = f.Object({
  tooltip: f.Input(),
  addonBefore: f.Input(),
  addonAfter: f.Input(),
  asterisk: f.Switch(),
  gridSpan: f.InputNumber(),
  ...formItemLayoutFields,
})
