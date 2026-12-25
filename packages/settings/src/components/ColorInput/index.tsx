import { usePrefix } from '@formvk/designable-react'
import { Input, Popover } from 'antd'
import cls from 'classnames'
import React, { useRef } from 'react'
import { SketchPicker } from 'react-color'

import { useColorInputStyles } from './styles'

export interface IColorInputProps {
  value?: string
  onChange?: (color: string) => void
}

export const ColorInput: React.FC<IColorInputProps> = props => {
  const container = useRef<HTMLDivElement>(null)
  const prefix = usePrefix('color-input')
  const { styles } = useColorInputStyles()
  const color = props.value as string
  return (
    <div ref={container} className={cls(prefix, styles.root)}>
      <Input
        value={props.value}
        onChange={e => {
          props.onChange?.(e.target.value)
        }}
        placeholder="Color"
        prefix={
          <Popover
            autoAdjustOverflow
            trigger="click"
            overlayInnerStyle={{ padding: 0 }}
            getPopupContainer={() => container.current as HTMLDivElement}
            content={
              <SketchPicker
                color={color}
                onChange={({ rgb }) => {
                  props.onChange?.(`rgba(${rgb.r},${rgb.g},${rgb.b},${rgb.a})`)
                }}
              />
            }
          >
            <div
              className={cls(prefix + '-color-tips', styles.colorTips)}
              style={{
                backgroundColor: color,
              }}
            />
          </Popover>
        }
      />
    </div>
  )
}
