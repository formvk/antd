import { Select, Input } from '@formvk/antd'
import { usePrefix } from '@formvk/designable-react'
import { RecursionField, useField, observer } from '@formvk/react'
import cls from 'classnames'
import React from 'react'

import { ColorInput } from '../ColorInput'
import { FoldItem } from '../FoldItem'
import { BackgroundImageInput } from '../ImageInput'
import { InputItems } from '../InputItems'
import { BackgroundSizeInput } from '../SizeInput'

export interface IBackgroundStyleSetterProps {
  className?: string
  style?: React.CSSProperties
}

export const BackgroundStyleSetter = observer<IBackgroundStyleSetterProps>(props => {
  const field = useField()
  const prefix = usePrefix('background-style-setter')
  return (
    <FoldItem className={cls(prefix, props.className)} label={field.title}>
      <FoldItem.Base>
        <RecursionField
          name="backgroundColor"
          basePath={field.address.parent()}
          schema={{
            type: 'string',
            name: 'backgroundColor',
            component: ColorInput,
          }}
        />
      </FoldItem.Base>
      <FoldItem.Extra>
        <InputItems>
          <InputItems.Item icon="Image">
            <RecursionField
              name="backgroundImage"
              basePath={field.address.parent()}
              schema={{
                type: 'string',
                name: 'backgroundImage',
                component: BackgroundImageInput,
              }}
            />
          </InputItems.Item>
          <InputItems.Item icon="ImageSize" width="50%">
            <RecursionField
              name="backgroundSize"
              basePath={field.address.parent()}
              schema={{
                type: 'string',
                name: 'backgroundSize',
                component: BackgroundSizeInput,
              }}
            />
          </InputItems.Item>
          <InputItems.Item icon="Repeat" width="50%">
            <RecursionField
              name="backgroundRepeat"
              basePath={field.address.parent()}
              schema={{
                type: 'string',
                name: 'backgroundRepeat',
                enum: [
                  {
                    label: 'No Repeat',
                    value: 'no-repeat',
                  },
                  {
                    label: 'Repeat',
                    value: 'repeat',
                  },
                  {
                    label: 'Repeat X',
                    value: 'repeat-x',
                  },
                  {
                    label: 'Repeat Y',
                    value: 'repeat-y',
                  },
                  {
                    label: 'Space',
                    value: 'space',
                  },
                  {
                    label: 'Round',
                    value: 'round',
                  },
                ],
                component: Select,
                componentProps: { style: { width: '100%' }, placeholder: 'Repeat' },
              }}
            />
          </InputItems.Item>
          <InputItems.Item icon="Position">
            <RecursionField
              name="backgroundPosition"
              basePath={field.address.parent()}
              schema={{
                type: 'string',
                name: 'backgroundPosition',
                component: Input,
                componentProps: { placeholder: 'center center' },
              }}
            />
          </InputItems.Item>
        </InputItems>
      </FoldItem.Extra>
    </FoldItem>
  )
})
