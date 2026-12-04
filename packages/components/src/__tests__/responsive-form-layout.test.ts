import { describe, expect, it } from 'vitest'

import { calcBreakpointIndex, calcFactor, calculateProps } from '../components/form-layout/useResponsiveFormLayout'

describe('useResponsiveFormLayout 纯计算函数', () => {
  describe('calcBreakpointIndex', () => {
    it('未配置断点时返回 undefined', () => {
      expect(calcBreakpointIndex(undefined, 100)).toBeUndefined()
    })

    it('按从小到大匹配第一个命中的断点', () => {
      expect(calcBreakpointIndex([500, 900], 400)).toBe(0)
      expect(calcBreakpointIndex([500, 900], 500)).toBe(0)
      expect(calcBreakpointIndex([500, 900], 700)).toBe(1)
      expect(calcBreakpointIndex([500, 900], 900)).toBe(1)
    })

    it('超过全部断点时返回 undefined', () => {
      expect(calcBreakpointIndex([500, 900], 1000)).toBeUndefined()
    })
  })

  describe('calcFactor', () => {
    it('索引 0 取第一项，不会被 || 兜底吞掉', () => {
      expect(calcFactor(['vertical', 'horizontal', 'inline'], 0)).toBe('vertical')
    })

    it('中间索引取对应项', () => {
      expect(calcFactor(['vertical', 'horizontal', 'inline'], 1)).toBe('horizontal')
    })

    it('未命中断点或索引越界时取最后一项', () => {
      expect(calcFactor(['vertical', 'horizontal'], undefined)).toBe('horizontal')
      expect(calcFactor(['vertical', 'horizontal'], 5)).toBe('horizontal')
    })

    it('非数组值原样返回', () => {
      expect(calcFactor(24, 0)).toBe(24)
    })
  })

  describe('calculateProps', () => {
    it('按宽度解析响应式数组属性并透传其余配置', () => {
      const result = calculateProps(400, {
        breakpoints: [500, 900],
        layout: ['vertical', 'horizontal'],
        labelCol: [6, 4],
        size: 'small',
      })
      expect(result.layout).toBe('vertical')
      expect(result.labelCol).toBe(6)
      expect(result.size).toBe('small')
    })

    it('未命中断点时使用数组最后一项', () => {
      const result = calculateProps(1200, {
        breakpoints: [500, 900],
        layout: ['vertical', 'horizontal'],
        wrapperAlign: ['left', 'right'],
      })
      expect(result.layout).toBe('horizontal')
      expect(result.wrapperAlign).toBe('right')
    })
  })
})
