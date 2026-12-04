import { isArr, isValid } from '@formvk/shared'
import type { ColProps } from 'antd'
import type { RefObject } from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'

type ColValue = number | ColProps

interface IProps {
  breakpoints?: number[]
  layout?: 'vertical' | 'horizontal' | 'inline' | ('vertical' | 'horizontal' | 'inline')[]
  labelCol?: ColValue | ColValue[]
  wrapperCol?: ColValue | ColValue[]
  labelAlign?: 'right' | 'left' | 'start' | 'end' | ('right' | 'left' | 'start' | 'end')[]
  wrapperAlign?: 'right' | 'left' | ('right' | 'left')[]
  [props: string]: any
}

interface ICalcBreakpointIndex {
  (originalBreakpoints: number[] | undefined, width: number): number | undefined
}

interface ICalculateProps {
  (width: number, props: IProps): IProps
}

interface IUseResponsiveFormLayout {
  (props: IProps): {
    ref: RefObject<HTMLDivElement | null>
    props: any
  }
}

export const calcBreakpointIndex: ICalcBreakpointIndex = (breakpoints, width) => {
  if (!breakpoints) return
  for (let i = 0; i < breakpoints.length; i++) {
    if (width <= breakpoints[i]) {
      return i
    }
  }
}

export const calcFactor = <T>(value: T | T[], breakpointIndex?: number): T => {
  if (Array.isArray(value)) {
    // 未命中断点时取最后一项；索引 0 是合法断点，不能用 || 兜底
    if (breakpointIndex === -1) return value[0]
    return value[breakpointIndex ?? value.length - 1] ?? value[value.length - 1]
  } else {
    return value
  }
}

const factor = <T>(value: T | T[], breakpointIndex?: number): T =>
  isValid(value) ? calcFactor(value as any, breakpointIndex) : value

export const calculateProps: ICalculateProps = (width, props) => {
  const { breakpoints, layout, labelAlign, wrapperAlign, labelCol, wrapperCol, ...otherProps } = props
  const breakpointIndex = calcBreakpointIndex(breakpoints, width)

  return {
    layout: factor(layout, breakpointIndex),
    labelAlign: factor(labelAlign, breakpointIndex),
    wrapperAlign: factor(wrapperAlign, breakpointIndex),
    labelCol: factor(labelCol, breakpointIndex),
    wrapperCol: factor(wrapperCol, breakpointIndex),
    ...otherProps,
  }
}

export const useResponsiveFormLayout: IUseResponsiveFormLayout = props => {
  const ref = useRef<HTMLDivElement>(null)
  const { breakpoints } = props
  const hasBreakpoints = isArr(breakpoints)
  const [width, setWidth] = useState<number>()

  useEffect(() => {
    if (!hasBreakpoints) return
    const element = ref.current
    if (!element) return
    // width 为原始值，重复设置同一宽度时 React 会跳过更新，不会形成渲染循环
    const updateWidth = () => setWidth(element.clientWidth)
    updateWidth()
    const resizeObserver = new ResizeObserver(updateWidth)
    resizeObserver.observe(element)
    return () => {
      resizeObserver.disconnect()
    }
  }, [hasBreakpoints])

  const responsiveProps = useMemo(() => {
    if (!hasBreakpoints) return props
    // 首帧 / SSR 尚无测量结果时按 0 宽度取第一个断点，避免把数组直接透传给 antd Col
    return calculateProps(width ?? 0, props)
  }, [hasBreakpoints, width, props])

  return {
    ref,
    props: responsiveProps,
  }
}
