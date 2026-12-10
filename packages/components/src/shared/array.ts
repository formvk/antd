import type { ArrayField } from '@formvk/core'
import type { Schema } from '@formvk/react'
import type { ReactNode } from 'react'

/** 数组项 schema 超出元组长度时的取用策略 */
export type ArrayItemSchemaMode = 'first' | 'loop'

/** 自定义数组项标题：返回 null / undefined 时不渲染标题内容 */
export type ArrayTitleRender = (field: ArrayField, index: number) => ReactNode

/**
 * 取数组项对应的 schema：
 * - `items` 为单个 schema 时直接返回；
 * - 索引在元组长度内按位置返回；
 * - 索引越界时，`first` 回退到第一项，`loop` 按索引循环。
 */
export const getArrayItemSchema = (
  items: Schema['items'] | undefined,
  index: number,
  mode: ArrayItemSchemaMode = 'first'
): Schema | undefined => {
  if (!items) return
  if (!Array.isArray(items)) return items
  if (!items.length) return
  if (index < items.length) return items[index]
  return mode === 'loop' ? items[index % items.length] : items[0]
}

/**
 * 判断反馈地址是否属于数组字段的第 `index` 项。
 *
 * 必须按路径段精确匹配：直接 `includes('items.1')` 会把 `items.10` 也命中。
 */
export const isArrayItemAddress = (fieldAddress: string, index: number, address?: string): boolean => {
  if (!address) return false
  const itemAddress = `${fieldAddress}.${index}`
  return address === itemAddress || address.startsWith(`${itemAddress}.`)
}

/**
 * 从反馈地址中解析数组项索引。
 *
 * 字段地址自身可能包含数字（嵌套数组，如 `users.0.roles`），
 * 因此必须先剥离字段地址前缀，再取紧随其后的数字段，不能直接在完整地址上取第一个数字。
 */
export const getArrayItemIndex = (fieldAddress: string, address?: string): number => {
  if (!address) return Number.NaN
  const relative =
    address === fieldAddress
      ? ''
      : address.startsWith(`${fieldAddress}.`)
        ? address.slice(fieldAddress.length + 1)
        : address
  const match = relative.match(/^(\d+)/)
  return match ? Number(match[1]) : Number.NaN
}
