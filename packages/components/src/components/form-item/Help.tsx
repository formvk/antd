import cls from 'classnames'
import { useState } from 'react'
import type { CSSProperties, FC, ReactNode } from 'react'

import { usePrefixCls } from '../../hooks'
import { useHelpStyle } from './style/help'

export interface IHelpProps {
  /** 帮助信息的类名前缀，默认与 FormItem 一致 */
  prefixCls?: string
  status?: string
  text: ReactNode
  /** 语义化样式：帮助信息容器 */
  className?: string
  style?: CSSProperties
  /** 语义化样式：单条帮助信息 */
  contentClassName?: string
  contentStyle?: CSSProperties
}

// 帮助信息收起 / 展开动画：容器常驻，切换 open 类触发 grid-template-rows 过渡；
// 收起时保留上一次的文本，保证收缩过程中内容仍然可见。
export const Help: FC<IHelpProps> = props => {
  const resolvedPrefixCls = usePrefixCls('formvk-item', { prefixCls: props.prefixCls })
  const [hashId, cssVarCls] = useHelpStyle(resolvedPrefixCls, `${resolvedPrefixCls}-help`)
  // 记住上一次非空文本：收起动画期间仍展示原内容，按条件调整 state 不会形成循环
  const [lastText, setLastText] = useState<ReactNode>(props.text)
  if (props.text && props.text !== lastText) {
    setLastText(props.text)
  }
  const open = !!props.text
  const displayText = props.text || lastText

  return (
    <div
      aria-hidden={!open}
      data-formvk-help={props.status || undefined}
      className={cls(
        {
          [`${resolvedPrefixCls}-help`]: true,
          [`${resolvedPrefixCls}-${props.status}-help`]: !!props.status,
          [`${resolvedPrefixCls}-help-open`]: open,
        },
        props.className,
        hashId,
        cssVarCls
      )}
      style={props.style}
    >
      <div className={cls(`${resolvedPrefixCls}-help-content`, props.contentClassName)} style={props.contentStyle}>
        {displayText}
      </div>
    </div>
  )
}

Help.displayName = 'Help'
