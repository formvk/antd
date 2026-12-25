import { Switch } from 'antd'
import React from 'react'

export interface IFormItemSwitcherProps {
  value?: string | null
  onChange?: (value?: string | null) => void
}

/**
 * 是否使用 FormItem 装饰器的开关（默认开启）。
 * - 默认：node.props.decorator 未声明，有 title 时自动使用 FormItem；
 * - 关闭：显式写入 decorator: null；
 * - 重新开启：移除显式声明（返回 undefined），保持 schema 简洁。
 */
export const FormItemSwitcher: React.FC<IFormItemSwitcherProps> = props => {
  return (
    <Switch
      checked={props.value !== null}
      onChange={value => {
        props.onChange?.(value ? undefined : null)
      }}
    />
  )
}
