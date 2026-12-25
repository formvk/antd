import { usePrefix } from '@formvk/designable-react'
import cls from 'classnames'
import React from 'react'

import { usePositionInputStyles } from './styles'

export interface IPositionInputProps {
  className?: string
  style?: React.CSSProperties
  value?: string
  onChange?: (value: string) => void
}

export const PositionInput: React.FC<IPositionInputProps> = props => {
  const prefix = usePrefix('position-input')
  const { styles } = usePositionInputStyles()
  const current = props.value || 'center'
  const createCellProps = (type: string) => ({
    className: cls(prefix + '-cell', styles.cell, { active: current === type }),
    onClick() {
      props.onChange?.(type)
    },
  })
  return (
    <div className={cls(prefix, styles.root, props.className)} style={props.style}>
      <div className={cls(prefix + '-row', styles.row)}>
        <div {...createCellProps('top')}>┳</div>
      </div>
      <div className={cls(prefix + '-row', styles.row)}>
        <div {...createCellProps('left')}>┣</div>
        <div {...createCellProps('center')}>╋</div>
        <div {...createCellProps('right')}>┫</div>
      </div>
      <div className={cls(prefix + '-row', styles.row)}>
        <div {...createCellProps('bottom')}>┻</div>
      </div>
    </div>
  )
}
