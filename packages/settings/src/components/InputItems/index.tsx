import { IconWidget, usePrefix } from '@formvk/designable-react'
import type { ReactFC } from '@formvk/reactive-react'
import cls from 'classnames'
import React, { useContext } from 'react'

import { useInputItemsStyles } from './styles'

export interface IInputItemsContext {
  width?: string | number
  vertical?: boolean
}

export interface IInputItemsProps {
  className?: string
  style?: React.CSSProperties
  width?: string | number
  vertical?: boolean
}

export interface IInputItemProps {
  className?: string
  style?: React.CSSProperties
  icon?: React.ReactNode
  width?: string | number
  vertical?: boolean
  title?: React.ReactNode
}

const InputItemsContext = React.createContext<IInputItemsContext>({})

const InternalInputItems: ReactFC<IInputItemsProps> = props => {
  const prefix = usePrefix('input-items')
  const { styles } = useInputItemsStyles()
  const contextValue = React.useMemo(() => ({ width: '100%', ...props }), [props])
  return (
    <InputItemsContext.Provider value={contextValue}>
      <div className={cls(prefix, styles.root, props.className)} style={props.style}>
        {props.children}
      </div>
    </InputItemsContext.Provider>
  )
}
const Item: ReactFC<IInputItemProps> = props => {
  const prefix = usePrefix('input-items-item')
  const ctx = useContext(InputItemsContext)
  const { styles } = useInputItemsStyles()
  return (
    <div
      className={cls(prefix, styles.item, props.className, {
        vertical: props.vertical || ctx.vertical,
      })}
      style={{ width: props.width || ctx.width, ...props.style }}
    >
      {props.icon && (
        <div className={cls(prefix + '-icon', styles.icon)}>
          <IconWidget infer={props.icon} size={16} />
        </div>
      )}
      {props.title && <div className={prefix + '-title'}>{props.title}</div>}
      <div className={cls(prefix + '-controller', styles.controller)}>{props.children}</div>
    </div>
  )
}

export const InputItems = Object.assign(InternalInputItems, {
  Item,
})
