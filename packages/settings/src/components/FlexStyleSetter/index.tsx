import { RadioGroup } from '@formvk/antd'
import { usePrefix, IconWidget } from '@formvk/designable-react'
import { RecursionField, useField, observer } from '@formvk/react'
import cls from 'classnames'
import React from 'react'

import { InputItems } from '../InputItems'
import { useFlexStyleSetterStyle } from './styles'
export interface IFlexStyleSetterProps {
  className?: string
  style?: React.CSSProperties
}

export const FlexStyleSetter = observer<IFlexStyleSetterProps>(props => {
  const field = useField()
  const prefix = usePrefix('flex-style-setter')
  const [hashId, cssVarCls] = useFlexStyleSetterStyle(prefix)
  return (
    <div className={cls(prefix, hashId, cssVarCls, props.className)} style={props.style}>
      <InputItems vertical>
        <RecursionField
          name="flexDirection"
          basePath={field.address.parent()}
          schema={{
            type: 'string',
            name: 'flexDirection',
            enum: [
              {
                label: <IconWidget infer="FlexDirectionRow" />,
                value: 'row',
              },
              {
                label: <IconWidget infer="FlexDirectionColumn" />,
                value: 'column',
              },
            ],
            reactions: (target: any) => {
              target.decorator[1].title = `Flex Direction : ${target.value || ''}`
            },
            decorator: InputItems.Item,
            component: RadioGroup,
            componentProps: { optionType: 'button' },
          }}
        />
        <RecursionField
          name="flexWrap"
          basePath={field.address.parent()}
          schema={{
            type: 'string',
            name: 'flexWrap',
            enum: [
              {
                label: <IconWidget infer="FlexNoWrap" />,
                value: 'nowrap',
              },
              {
                label: <IconWidget infer="FlexWrap" />,
                value: 'wrap',
              },
            ],
            reactions: (target: any) => {
              target.decorator[1].title = `Flex Wrap : ${target.value || ''}`
            },
            decorator: InputItems.Item,
            component: RadioGroup,
            componentProps: { optionType: 'button' },
          }}
        />
        <RecursionField
          name="alignContent"
          basePath={field.address.parent()}
          schema={{
            type: 'string',
            name: 'alignContent',
            enum: [
              {
                label: <IconWidget infer="FlexAlignContentCenter" />,
                value: 'center',
              },
              {
                label: <IconWidget infer="FlexAlignContentStart" />,
                value: 'flex-start',
              },
              {
                label: <IconWidget infer="FlexAlignContentEnd" />,
                value: 'flex-end',
              },
              {
                label: <IconWidget infer="FlexAlignContentSpaceAround" />,
                value: 'space-around',
              },
              {
                label: <IconWidget infer="FlexAlignContentSpaceBetween" />,
                value: 'space-between',
              },
              {
                label: <IconWidget infer="FlexAlignContentStretch" />,
                value: 'stretch',
              },
            ],
            reactions: (target: any) => {
              target.decorator[1].title = `Align Content : ${target.value || ''}`
            },
            decorator: InputItems.Item,
            component: RadioGroup,
            componentProps: { optionType: 'button' },
          }}
        />
        <RecursionField
          name="justifyContent"
          basePath={field.address.parent()}
          schema={{
            type: 'string',
            name: 'justifyContent',
            enum: [
              {
                label: <IconWidget infer="FlexJustifyCenter" />,
                value: 'center',
              },
              {
                label: <IconWidget infer="FlexJustifyStart" />,
                value: 'flex-start',
              },
              {
                label: <IconWidget infer="FlexJustifyEnd" />,
                value: 'flex-end',
              },
              {
                label: <IconWidget infer="FlexJustifySpaceAround" />,
                value: 'space-around',
              },
              {
                label: <IconWidget infer="FlexJustifySpaceBetween" />,
                value: 'space-between',
              },
              {
                label: <IconWidget infer="FlexJustifySpaceEvenly" />,
                value: 'space-evenly',
              },
            ],
            reactions: (target: any) => {
              target.decorator[1].title = `Justify Content : ${target.value || ''}`
            },
            decorator: InputItems.Item,
            component: RadioGroup,
            componentProps: { optionType: 'button' },
          }}
        />
        <RecursionField
          name="alignItems"
          basePath={field.address.parent()}
          schema={{
            type: 'string',
            name: 'alignItems',
            enum: [
              {
                label: <IconWidget infer="FlexAlignItemsCenter" />,
                value: 'center',
              },
              {
                label: <IconWidget infer="FlexAlignItemsStart" />,
                value: 'flex-start',
              },
              {
                label: <IconWidget infer="FlexAlignItemsEnd" />,
                value: 'flex-end',
              },
              {
                label: <IconWidget infer="FlexAlignItemsStretch" />,
                value: 'stretch',
              },
              {
                label: <IconWidget infer="FlexAlignItemsBaseline" />,
                value: 'baseline',
              },
            ],
            reactions: (target: any) => {
              target.decorator[1].title = `Align Items : ${target.value || ''}`
            },
            decorator: InputItems.Item,
            component: RadioGroup,
            componentProps: { optionType: 'button' },
          }}
        />
      </InputItems>
    </div>
  )
})
