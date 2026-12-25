import { BaseItem } from '@formvk/antd'
import type { Field as FieldType } from '@formvk/core'
import { usePrefix, IconWidget } from '@formvk/designable-react'
import { RecursionField, useField, observer } from '@formvk/react'
import { Radio } from 'antd'
import cls from 'classnames'
import React from 'react'

import { FlexStyleSetter } from '../FlexStyleSetter'
import { useDisplayStyleSetterStyle } from './styles'
export interface IDisplayStyleSetterProps {
  className?: string
  style?: React.CSSProperties
  value?: string
  onChange?: (value: string) => void
}

export const DisplayStyleSetter = observer<IDisplayStyleSetterProps>(props => {
  const field = useField<FieldType>()
  const prefix = usePrefix('display-style-setter')
  const [hashId, cssVarCls] = useDisplayStyleSetterStyle(prefix)
  return (
    <>
      <BaseItem label={field.title} className={cls(prefix, hashId, cssVarCls, props.className)} style={props.style}>
        <Radio.Group
          className={cls(`${prefix}-radio`)}
          options={[
            {
              label: <IconWidget infer="DisplayBlock" size={16} />,
              value: 'block',
            },
            {
              label: <IconWidget infer="DisplayInlineBlock" size={16} />,
              value: 'inline-block',
            },
            {
              label: <IconWidget infer="DisplayInline" size={16} />,
              value: 'inline',
            },
            {
              label: <IconWidget infer="DisplayFlex" size={16} />,
              value: 'flex',
            },
          ]}
          value={props.value}
          onChange={e => {
            props.onChange?.(e.target.value)
          }}
          optionType="button"
        />
      </BaseItem>
      <RecursionField
        name="flex"
        basePath={field.address.parent()}
        schema={{
          type: 'string',
          name: 'flex',
          visible: false,
          reactions: (flexField: any) => {
            flexField.visible = field.value === 'flex'
          },
          component: FlexStyleSetter,
        }}
      />
    </>
  )
})
