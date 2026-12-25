import { usePrefix, IconWidget } from '@formvk/designable-react'
import { useField, observer } from '@formvk/react'
import cls from 'classnames'
import React, { useState } from 'react'

import { useCollapseItemStyle } from './styles'

export interface ICollapseItemProps {
  className?: string
  style?: React.CSSProperties
  defaultExpand?: boolean
}

export const CollapseItem = observer<ICollapseItemProps>(props => {
  const prefix = usePrefix('collapse-item')
  const field = useField()
  const [expand, setExpand] = useState(props.defaultExpand ?? true)
  const [hashId, cssVarCls] = useCollapseItemStyle(prefix)
  return (
    <div className={cls(prefix, hashId, cssVarCls, props.className, { expand })} style={props.style}>
      <div
        className={cls(prefix + '-header')}
        onClick={e => {
          e.stopPropagation()
          e.preventDefault()
          setExpand(!expand)
        }}
      >
        <div className={cls(prefix + '-header-expand')}>
          <IconWidget infer="Expand" size={10} />
        </div>
        <div className={prefix + '-header-content'}>{field.title}</div>
      </div>
      <div className={cls(prefix + '-content')}>{props.children}</div>
    </div>
  )
})
