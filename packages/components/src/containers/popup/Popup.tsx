import type { FC } from 'react'

import { DrawerForm, ModalForm, PopoverForm } from './widgets'
import type { DrawerFormProps, ModalFormProps, PopoverFormProps } from './widgets'

export type PopupFormProps =
  | (DrawerFormProps & {
      /** 弹窗类型，默认为 drawer */
      type?: 'drawer'
    })
  | (ModalFormProps & {
      type: 'modal'
    })
  | (PopoverFormProps & {
      type: 'popover'
    })

export const PopupForm: FC<PopupFormProps> = props => {
  const { type, ...rest } = props
  if (type === 'popover') return <PopoverForm {...(rest as PopoverFormProps)} />
  return type === 'modal' ? <ModalForm {...(rest as ModalFormProps)} /> : <DrawerForm {...(rest as DrawerFormProps)} />
}
