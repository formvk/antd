import { usePrefix } from '@formvk/designable-react'
import { observer } from '@formvk/reactive-react'
import cls from 'classnames'
import type { ReactNode } from 'react'

import { useDataSourceSetterStyles } from './styles'

export interface IHeaderProps {
  extra: ReactNode | null
  title: ReactNode | string
}

export const Header = observer<IHeaderProps>(({ extra, title }) => {
  const prefix = usePrefix('data-source-setter')
  const { styles } = useDataSourceSetterStyles()
  return (
    <div className={cls(prefix + '-layout-item-header', styles.layoutItemHeader)}>
      <div className={`${prefix + '-layout-item-title'}`}>{title}</div>
      {extra}
    </div>
  )
})
