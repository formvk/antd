import { useField } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { SchemaKey } from '@formvk/schema'
import { Badge } from 'antd'
import type { ReactNode } from 'react'

export interface FeedbackBadgeProps {
  /** 相对当前字段的子级 key（schema 属性名或数组索引） */
  name: SchemaKey | number
  /** 是否递归查询子级反馈（`**`），默认为 `*` */
  deep?: boolean
  children: ReactNode
}

/**
 * 按子级地址查询 error 反馈：有错误时在内容上叠加数量徽标。
 * FormTab / FormCollapse / ArrayCollapse 的表头错误提示共用。
 */
export const FeedbackBadge: ReactFC<FeedbackBadgeProps> = observer(props => {
  const field = useField()
  if (!field) return <>{props.children}</>
  const errors = field.form.queryFeedbacks({
    type: 'error',
    address: `${field.address.concat(props.name)}.${props.deep ? '**' : '*'}`,
  })
  if (!errors.length) return <>{props.children}</>
  return (
    <Badge size="small" count={errors.length}>
      {props.children}
    </Badge>
  )
})
