import { usePrefix } from '@formvk/designable-react'
import cls from 'classnames'
import React from 'react'

import { useCornerInputStyle } from './styles'

export interface ICornerInputProps {
  className?: string
  style?: React.CSSProperties
  value?: string
  onChange?: (value: string) => void
}

export const CornerInput: React.FC<ICornerInputProps> = props => {
  const prefix = usePrefix('corner-input')
  const [hashId, cssVarCls] = useCornerInputStyle(prefix)
  const current = props.value || 'all'
  const createCellProps = (type: string) => ({
    className: cls(`${prefix}-cell`, { active: current === type }),
    onClick() {
      props.onChange?.(type)
    },
  })
  return (
    <div className={cls(prefix, hashId, cssVarCls, props.className)} style={props.style}>
      <div className={cls(`${prefix}-column`)}>
        <div {...createCellProps('topLeft')}>┏</div>
        <div {...createCellProps('bottomLeft')}>┗</div>
      </div>
      <div className={cls(`${prefix}-column`)}>
        <div {...createCellProps('all')}>╋</div>
      </div>
      <div className={cls(`${prefix}-column`)}>
        <div {...createCellProps('topRight')}>┓</div>
        <div {...createCellProps('bottomRight')}>┛</div>
      </div>
    </div>
  )
}
