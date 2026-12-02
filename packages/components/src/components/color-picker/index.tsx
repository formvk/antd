import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { ColorPicker as AntdColorPicker } from 'antd'
import type { ColorPickerProps } from 'antd/es/color-picker'

import { TextColorPicker } from '../preview-text'

export const ColorPicker: ReactFC<ColorPickerProps> = connect(
  AntdColorPicker,
  mapProps((props, field) => ({
    ...props,
    // onChange 的原始值是 AggregationColor，字段统一存 hex 字符串
    onChange: (color: any) => (field as any).onInput?.(color?.toHexString?.() ?? color),
  })),
  mapReadPretty(TextColorPicker)
)
