import { usePrefix } from '@formvk/designable-react'
import cls from 'classnames'
import React from 'react'

import { useCornerInputStyles } from './styles'

export interface ICornerInputProps {
  className?: string
  style?: React.CSSProperties
  value?: string
  onChange?: (value: string) => void
}

export const CornerInput: React.FC<ICornerInputProps> = props => {
  const prefix = usePrefix('corner-input')
  const { styles } = useCornerInputStyles()
  const current = props.value || 'all'
  const createCellProps = (type: string) => ({
    className: cls(prefix + '-cell', styles.cell, { active: current === type }),
    onClick() {
      props.onChange?.(type)
    },
  })
  return (
    <div className={cls(prefix, styles.root, props.className)} style={props.style}>
      <div className={cls(prefix + '-column', styles.column)}>
        <div {...createCellProps('topLeft')}>┏</div>
        <div {...createCellProps('bottomLeft')}>┗</div>
      </div>
      <div className={cls(prefix + '-column', styles.column)}>
        <div {...createCellProps('all')}>╋</div>
      </div>
      <div className={cls(prefix + '-column', styles.column)}>
        <div {...createCellProps('topRight')}>┓</div>
        <div {...createCellProps('bottomRight')}>┛</div>
      </div>
    </div>
  )
}
