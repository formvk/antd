import {
  BackgroundStyleSetter,
  BorderRadiusStyleSetter,
  BorderStyleSetter,
  BoxShadowStyleSetter,
  BoxStyleSetter,
  DisplayStyleSetter,
  FontStyleSetter,
  SizeInput,
} from '@formvk/designable-antd-settings'

import { f } from '../../../forms/components'

/** 样式 Setter 自带标签，显式关闭默认 FormItem 装饰器，避免与 useFormItem 重复包裹。 */
const selfLabeledField = (component: any) => f.Field({ component, decorator: null } as any)

/** 样式对象 schema：挂载到 style / componentProps.style / decoratorProps.style 下，子字段用相对名。 */
export const CSSStyle = f.Object({
  width: f.Field({ component: SizeInput }),
  height: f.Field({ component: SizeInput }),
  display: selfLabeledField(DisplayStyleSetter),
  background: selfLabeledField(BackgroundStyleSetter),
  boxShadow: selfLabeledField(BoxShadowStyleSetter),
  font: selfLabeledField(FontStyleSetter),
  margin: selfLabeledField(BoxStyleSetter),
  padding: selfLabeledField(BoxStyleSetter),
  borderRadius: selfLabeledField(BorderRadiusStyleSetter),
  border: selfLabeledField(BorderStyleSetter),
  opacity: f.Slider({
    componentProps: {
      defaultValue: 1,
      min: 0,
      max: 1,
      step: 0.01,
    },
  }),
})
