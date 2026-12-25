import { BaseItem } from '@formvk/antd'
import type { IFormItemProps } from '@formvk/antd'
import { IconWidget, usePrefix } from '@formvk/designable-react'
import { useField, observer } from '@formvk/react'
import cls from 'classnames'
import React, { Fragment, useRef, useState } from 'react'

import { useFoldItemStyles } from './styles'

const ExpandedMap = new Map<string, boolean>()

const InternalFoldItem = observer<IFormItemProps>(({ className, children, ...props }) => {
  const prefix = usePrefix('fold-item')
  const field = useField()
  const { styles } = useFoldItemStyles()
  const address = field.address.toString()
  const [expand, setExpand] = useState<{ value: boolean }>(() => ({
    value: Boolean(ExpandedMap.get(address)),
  }))
  const slots = useRef<{ base: React.ReactNode; extra: React.ReactNode }>({
    base: null,
    extra: null,
  })
  React.Children.forEach(children, node => {
    if (React.isValidElement(node)) {
      const element = node as React.ReactElement<any>
      const displayName = (element.type as any)?.displayName
      if (displayName === 'FoldItem.Base') {
        slots.current.base = element.props.children
      }
      if (displayName === 'FoldItem.Extra') {
        slots.current.extra = element.props.children
      }
    }
  })
  return (
    <div className={cls(prefix, styles.root, className)}>
      <div
        className={cls(prefix + '-base', styles.base)}
        onClick={() => {
          const next = !expand.value
          expand.value = next
          setExpand({ value: next })
          ExpandedMap.set(address, next)
        }}
      >
        <BaseItem
          {...(props as any)}
          label={
            <span
              className={cls(prefix + '-title', styles.title, {
                expand: expand.value,
              })}
            >
              {slots.current.extra && <IconWidget infer="Expand" size={10} />}
              {props.label}
            </span>
          }
        >
          <div
            style={{ width: '100%' }}
            onClick={e => {
              e.stopPropagation()
            }}
          >
            {slots.current.base}
          </div>
        </BaseItem>
      </div>
      {expand.value && slots.current.extra && (
        <div className={cls(prefix + '-extra', styles.extra)}>{slots.current.extra}</div>
      )}
    </div>
  )
})

const Base: React.FC<{ children?: React.ReactNode }> = () => {
  return <Fragment />
}

Base.displayName = 'FoldItem.Base'

const Extra: React.FC<{ children?: React.ReactNode }> = () => {
  return <Fragment />
}

Extra.displayName = 'FoldItem.Extra'

export const FoldItem = Object.assign(InternalFoldItem, {
  Base,
  Extra,
})
