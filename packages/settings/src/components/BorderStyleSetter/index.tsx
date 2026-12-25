import { ColorPicker, Select } from '@formvk/antd'
import type { Field as FieldType } from '@formvk/core'
import { usePrefix } from '@formvk/designable-react'
import { RecursionField, useField, observer } from '@formvk/react'
import { observable } from '@formvk/reactive'
import cls from 'classnames'
import React, { Fragment, useMemo } from 'react'

import { camelCase } from '../../shared/utils'
import { FoldItem } from '../FoldItem'
import { PositionInput } from '../PositionInput'
import { SizeInput } from '../SizeInput'
import { useBorderStyleSetterStyle } from './styles'

const Positions = ['center', 'top', 'right', 'bottom', 'left']

const createBorderProp = (position: string, key: string) => {
  const insert = position === 'center' ? '' : `-${position}`
  return camelCase(`border${insert}-${key}`)
}

const parseInitPosition = (field: FieldType) => {
  const basePath = field.address.parent()
  for (let i = 0; i < Positions.length; i++) {
    const position = Positions[i]
    const stylePath = `${basePath}.${createBorderProp(position, 'style')}`
    const widthPath = `${basePath}.${createBorderProp(position, 'width')}`
    const colorPath = `${basePath}.${createBorderProp(position, 'color')}`
    if (field.query(stylePath).value() || field.query(widthPath).value() || field.query(colorPath).value()) {
      return position
    }
  }
  return 'center'
}
export interface IBorderStyleSetterProps {
  className?: string
  style?: React.CSSProperties
}

export const BorderStyleSetter = observer<IBorderStyleSetterProps>(({ className, style }) => {
  const field = useField<FieldType>()
  const prefix = usePrefix('border-style-setter')
  const [hashId, cssVarCls] = useBorderStyleSetterStyle(prefix)
  const currentPosition = useMemo(
    () =>
      observable({
        value: parseInitPosition(field),
      }),
    [field]
  )
  const borderStyleOptions = useMemo(
    () => [
      {
        label: 'None',
        value: 'none',
      },
      {
        label: <span className={cls('border-style-solid-line', hashId)} />,
        value: 'solid',
      },
      {
        label: <span className={cls('border-style-dashed-line', hashId)} />,
        value: 'dashed',
      },
      {
        label: <span className={cls('border-style-dotted-line', hashId)} />,
        value: 'dotted',
      },
    ],
    [hashId]
  )
  const createReaction = (position: string) => (targetField: FieldType) => {
    targetField.display = currentPosition.value === position ? 'visible' : 'hidden'
    if (position !== 'center') {
      const borderStyle = targetField.query('.borderStyle').value()
      const borderWidth = targetField.query('.borderWidth').value()
      const borderColor = targetField.query('.borderColor').value()
      if (borderStyle || borderWidth || borderColor) {
        targetField.value = undefined
      }
    }
  }

  return (
    <FoldItem label={field.title}>
      <FoldItem.Extra>
        <div className={cls(prefix, hashId, cssVarCls, className)} style={style}>
          <div className={cls(prefix + '-position')}>
            <PositionInput
              value={currentPosition.value}
              onChange={value => {
                currentPosition.value = value
              }}
            />
          </div>
          <div className={cls(prefix + '-input')}>
            {Positions.map(position => {
              const styleName = createBorderProp(position, 'style')
              const widthName = createBorderProp(position, 'width')
              const colorName = createBorderProp(position, 'color')
              const basePath = field.address.parent()
              return (
                <Fragment key={position}>
                  <RecursionField
                    name={styleName}
                    basePath={basePath}
                    schema={{
                      type: 'string',
                      name: styleName,
                      enum: borderStyleOptions,
                      reactions: createReaction(position),
                      component: Select,
                      componentProps: { placeholder: 'Please Select' },
                    }}
                  />
                  <RecursionField
                    name={widthName}
                    basePath={basePath}
                    schema={{
                      type: 'string',
                      name: widthName,
                      reactions: createReaction(position),
                      component: SizeInput,
                      componentProps: { exclude: ['auto'] },
                    }}
                  />
                  <RecursionField
                    name={colorName}
                    basePath={basePath}
                    schema={{
                      type: 'string',
                      name: colorName,
                      reactions: createReaction(position),
                      component: ColorPicker,
                    }}
                  />
                </Fragment>
              )
            })}
          </div>
        </div>
      </FoldItem.Extra>
    </FoldItem>
  )
})
