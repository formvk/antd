/** 按从小到大排列的断点匹配宽度：命中的第一个断点为索引，超过全部断点时返回 undefined */
export function getBreakpointIndex(breakpoints: number[] | undefined, width: number): number | undefined {
  if (!breakpoints) return
  for (let i = 0; i < breakpoints.length; i++) {
    if (width <= breakpoints[i]) {
      return i
    }
  }
}

/**
 * 按断点索引从响应式数组取值。
 * 未命中/索引越界时统一取最后一项（最宽屏配置），索引 0 是合法断点。
 */
export function getResponsiveFactor<T>(value: T | T[], breakpointIndex?: number): T {
  if (!Array.isArray(value)) return value
  return value[breakpointIndex ?? value.length - 1] ?? value[value.length - 1]
}
