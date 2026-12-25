import { usePrefix } from '@formvk/designable-react'
import { observer } from '@formvk/reactive-react'
import cls from 'classnames'
import type { ReactNode } from 'react'

export interface IHeaderProps {
  extra: ReactNode | null
  title: ReactNode | string
}

export const Header = observer<IHeaderProps>(({ extra, title }) => {
  const prefix = usePrefix('data-source-setter')
  return (
    <div className={cls(prefix + '-layout-item-header')}>
      <div className={`${prefix + '-layout-item-title'}`}>{title}</div>
      {extra}
    </div>
  )
})
