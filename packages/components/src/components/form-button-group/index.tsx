/**
 * 1. FormItem网格布局
 * 2. 居中，居右，居左布局
 * 3. 行内布局
 * 4. 吸底布局
 */
import type { ReactFC } from '@formvk/reactive-react'
import { Space } from 'antd'
import type { SpaceProps } from 'antd/es/space'
import cls from 'classnames'
import { useLayoutEffect, useRef, useState } from 'react'
import type { ComponentProps, CSSProperties, PropsWithChildren } from 'react'
import StickyBox from 'react-sticky-box'

import { usePrefixCls } from '../../hooks'
import { BaseItem } from '../form-item'
import type { IFormItemProps } from '../form-item'
import { useStyle } from './style'

interface IStickyProps extends ComponentProps<typeof StickyBox> {
  align?: CSSProperties['textAlign']
}

type IFormButtonGroupProps = Omit<SpaceProps, 'align' | 'size'> & {
  align?: CSSProperties['textAlign']
  gutter?: number
}

interface IFormButtonGroupItemProps extends IFormItemProps {
  gutter?: number
}

type ComposedButtonGroup = ReactFC<IFormButtonGroupProps> & {
  Sticky: ReactFC<PropsWithChildren<IStickyProps>>
  FormItem: ReactFC<IFormButtonGroupItemProps>
}

function getInheritedBackgroundColor(el: HTMLElement) {
  // get default style for current browser
  const defaultStyle = getDefaultBackground() // typically "rgba(0, 0, 0, 0)"

  // get computed color for el
  const backgroundColor = window.getComputedStyle(el).backgroundColor

  // if we got a real value, return it
  if (backgroundColor !== defaultStyle) return backgroundColor

  // if we've reached the top parent el without getting an explicit color, return default
  if (!el.parentElement) return defaultStyle

  // otherwise, recurse and try again on parent element
  return getInheritedBackgroundColor(el.parentElement)
}

let cachedDefaultBackground: string | undefined

function getDefaultBackground() {
  // 默认背景色只与浏览器有关，缓存一次即可，避免每次探测都往 head 插入节点
  if (cachedDefaultBackground !== undefined) return cachedDefaultBackground
  const div = document.createElement('div')
  document.head.appendChild(div)
  const bg = window.getComputedStyle(div).backgroundColor
  document.head.removeChild(div)
  cachedDefaultBackground = bg
  return bg
}

export const FormButtonGroup = ((props: IFormButtonGroupProps) => {
  const { align = 'left', gutter, ...restProps } = props
  const prefixCls = usePrefixCls('formvk-button-group')
  return (
    <Space
      {...restProps}
      size={gutter}
      className={cls(prefixCls, props.className)}
      style={{
        ...props.style,
        justifyContent: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
        display: 'flex',
      }}
    >
      {props.children}
    </Space>
  )
}) as ComposedButtonGroup

FormButtonGroup.FormItem = (props: PropsWithChildren<IFormButtonGroupItemProps>) => {
  const { gutter, ...restProps } = props
  return (
    <BaseItem
      {...restProps}
      label=" "
      style={{
        margin: 0,
        padding: 0,
        ...props.style,
        width: '100%',
      }}
      colon={false}
    >
      {(props.children as { length?: number } | undefined)?.length ? (
        <Space size={gutter}>{props.children}</Space>
      ) : (
        props.children
      )}
    </BaseItem>
  )
}

FormButtonGroup.Sticky = (props: PropsWithChildren<IStickyProps>) => {
  const { align = 'left', ...restProps } = props
  const ref = useRef<HTMLDivElement>(null)
  const [color, setColor] = useState('transparent')
  const prefixCls = usePrefixCls('formvk-button-group')
  const [hashId, cssVarCls] = useStyle(prefixCls, `${prefixCls}-sticky`)

  useLayoutEffect(() => {
    if (ref.current) {
      const computed = getInheritedBackgroundColor(ref.current)
      if (computed !== color) {
        setColor(computed)
      }
    }
  }, [color])
  return (
    <StickyBox
      {...restProps}
      className={cls(`${prefixCls}-sticky`, hashId, cssVarCls, props.className)}
      style={{
        backgroundColor: color,
        ...props.style,
      }}
      bottom
    >
      <div
        ref={ref}
        className={`${prefixCls}-sticky-inner`}
        style={{
          justifyContent: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
        }}
      >
        {props.children}
      </div>
    </StickyBox>
  )
}
