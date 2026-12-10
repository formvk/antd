import { describe, expect, it } from 'vitest'

import { getArrayItemIndex, isArrayItemAddress } from '../shared'

describe('isArrayItemAddress', () => {
  it('按路径段精确匹配，索引 1 不会命中 10~19', () => {
    expect(isArrayItemAddress('users', 1, 'users.1.name')).toBe(true)
    expect(isArrayItemAddress('users', 1, 'users.1')).toBe(true)
    expect(isArrayItemAddress('users', 1, 'users.10.name')).toBe(false)
    expect(isArrayItemAddress('users', 1, 'users.11')).toBe(false)
  })

  it('支持字段地址自身包含数字的嵌套数组', () => {
    expect(isArrayItemAddress('users.0.roles', 2, 'users.0.roles.2.name')).toBe(true)
    expect(isArrayItemAddress('users.0.roles', 2, 'users.0.roles.20.name')).toBe(false)
  })

  it('字段自身地址与无关地址不计入任何一项', () => {
    expect(isArrayItemAddress('users', 0, 'users')).toBe(false)
    expect(isArrayItemAddress('users', 0, undefined)).toBe(false)
  })
})

describe('getArrayItemIndex', () => {
  it('先剥离字段地址前缀再取索引', () => {
    expect(getArrayItemIndex('users', 'users.10.name')).toBe(10)
    expect(getArrayItemIndex('users', 'users.2')).toBe(2)
  })

  it('字段地址自身包含数字时仍取数组项索引', () => {
    expect(getArrayItemIndex('users.0.roles', 'users.0.roles.2.name')).toBe(2)
  })

  it('无法解析时返回 NaN', () => {
    expect(getArrayItemIndex('users.0.roles', 'users.0.roles')).toBeNaN()
    expect(getArrayItemIndex('users', undefined)).toBeNaN()
  })
})
