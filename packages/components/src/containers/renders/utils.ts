import { isValid } from '@formvk/shared'
import { isValidElement } from 'react'
import type { ReactNode } from 'react'

/** 空值回退到占位符；对象值优先取 label / title / value，避免 React 直接渲染对象报错 */
export function renderPlaceholder(value?: unknown, placeholder: ReactNode = '--') {
  if (!isValid(value) || value === '') return placeholder
  if (typeof value === 'object' && value !== null && !Array.isArray(value) && !isValidElement(value)) {
    const record = value as Record<string, unknown>
    const text = record.label ?? record.title ?? record.value
    return isValid(text) && text !== '' ? String(text) : placeholder
  }
  return value as ReactNode
}

/** 在选项树中查找目标值，返回从根到目标节点的链路 */
export function findOption<T extends { value?: any; children?: T[] }>(tree: T[], targetValue: unknown): T[] {
  const chain: T[] = []

  const traverse = (nodes: T[], parent: T[]): boolean => {
    const target = nodes.find(node => node.value === targetValue)
    if (target) {
      chain.push(...parent, target)
      return true
    }
    return nodes.some(node => (node.children?.length ? traverse(node.children as T[], [...parent, node]) : false))
  }

  if (!isValid(targetValue)) return chain

  traverse(tree, [])
  return chain
}
