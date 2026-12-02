import cls from 'classnames'
import { useState } from 'react'
import type { FC, ReactNode } from 'react'

import { usePrefixCls } from '../../shared'
import { useHelpStyle } from './style/help'

export interface IHelpProps {
  /** 帮助信息的类名前缀，默认与 FormItem 一致 */
  prefixCls?: string
  status?: string
  text: ReactNode
}

// 帮助信息收起 / 展开动画：容器常驻，切换 open 类触发 grid-template-rows 过渡；
// 收起时保留上一次的文本，保证收缩过程中内容仍然可见。
export const Help: FC<IHelpProps> = ({ prefixCls, status, text }) => {
  const resolvedPrefixCls = usePrefixCls('formvk-item', { prefixCls })
  const [wrapSSR, hashId] = useHelpStyle(resolvedPrefixCls)
  // 记录上一次非空文本，用于收起动画期间继续展示
  const [lastText, setLastText] = useState<ReactNode>(text)
  if (text && text !== lastText) {
    setLastText(text)
  }
  const open = !!text
  const displayText = text || lastText

  return wrapSSR(
    <div
      aria-hidden={!open}
      data-formvk-help={status || undefined}
      className={cls(
        {
          [`${resolvedPrefixCls}-help`]: true,
          [`${resolvedPrefixCls}-${status}-help`]: !!status,
          [`${resolvedPrefixCls}-help-open`]: open,
        },
        hashId
      )}
    >
      <div className={`${resolvedPrefixCls}-help-content`}>{displayText}</div>
    </div>
  )
}

Help.displayName = 'Help'
