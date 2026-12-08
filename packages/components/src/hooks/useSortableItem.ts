import { createContextHook } from '@formvk/react'

/**
 * 显式声明 context 类型，避免 dnd-kit 内部 Transform 等传递依赖类型
 * 泄漏到声明产物（TS2883 可移植性约束）。
 */
export interface ISortableItemContext {
  attributes?: Record<string, any>
  listeners?: Record<string, any>
  setNodeRef?: (element: HTMLElement | null) => void
  transform?: any
  transition?: string
  isDragging?: boolean
}

const [SortableItemProvider, useSortableItemContext] = createContextHook<Partial<ISortableItemContext>>('SortableItem')

export { SortableItemProvider }

// 空对象保持模块级引用稳定，未包裹 SortableElement 时复用同一份空值
const EMPTY_SORTABLE_ITEM: Partial<ISortableItemContext> = {}

export const useSortableItem = (): Partial<ISortableItemContext> => useSortableItemContext(true) ?? EMPTY_SORTABLE_ITEM
