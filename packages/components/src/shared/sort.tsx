import { DndContext } from '@dnd-kit/core'
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core'
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { createContextHook } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { useMemo } from 'react'
import type { CSSProperties, HTMLAttributes, PropsWithChildren, ReactElement } from 'react'

import { SortableItemProvider, useSortableItem } from '../hooks'

const [SortableStartProvider, useSortableStartContext] = createContextHook<number>('SortableStart')

export interface ISortableRootProps {
  accessibility?: {
    container?: Element
  }
  start?: number
  onSortStart?: (event: DragStartEvent) => void
  onSortEnd?: (event: { oldIndex: number; newIndex: number }) => void
}

/**
 * 拖拽上下文：只提供 DndContext，不产生额外 DOM 包裹。
 * 用于需要把拖拽上下文放在特定容器之外（如 ArrayTable 的 tbody）的场景。
 */
export function SortableRoot(props: PropsWithChildren<ISortableRootProps>) {
  const start = props.start ?? 0
  const handleSortEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return
    props.onSortEnd?.({
      oldIndex: +active.id - 1 - start,
      newIndex: +over.id - 1 - start,
    })
  }

  return (
    <DndContext accessibility={props.accessibility} onDragStart={props.onSortStart} onDragEnd={handleSortEnd}>
      {props.children}
    </DndContext>
  )
}

/** 可排序项上下文：仅提供 SortableContext，不产生额外 DOM 包裹 */
export function SortableItems(props: PropsWithChildren<{ list: any[]; start?: number }>) {
  const start = props.start ?? 0
  return (
    <SortableStartProvider value={start}>
      <SortableContext items={props.list.map((_, index) => index + start + 1)} strategy={verticalListSortingStrategy}>
        {props.children}
      </SortableContext>
    </SortableStartProvider>
  )
}

export interface ISortableContainerProps extends ISortableRootProps {
  list: any[]
  start?: number
}

export function SortableContainer<T extends HTMLAttributes<HTMLElement>>(
  Component: ReactFC<T>
): ReactFC<ISortableContainerProps & T> {
  return function SortableContainerComponent(props: ISortableContainerProps & T) {
    const { list, start = 0, accessibility, onSortStart, onSortEnd, ...restProps } = props
    return (
      <SortableRoot start={start} accessibility={accessibility} onSortStart={onSortStart} onSortEnd={onSortEnd}>
        <SortableItems list={list} start={start}>
          <Component {...(restProps as unknown as T)}>{props.children}</Component>
        </SortableItems>
      </SortableRoot>
    )
  }
}

export interface ISortableElementProps {
  index?: number
  lockAxis?: 'x' | 'y'
}

export function SortableElement<T extends HTMLAttributes<HTMLElement>>(
  Component: ReactFC<T>
): ReactFC<T & ISortableElementProps> {
  return function SortableElementComponent(props: T & ISortableElementProps) {
    const { index = 0, lockAxis, ...restProps } = props
    const start = useSortableStartContext(true) ?? 0
    const sortable = useSortable({
      id: index + start + 1,
    })
    const { setNodeRef, transform, transition, isDragging } = sortable
    const resolvedTransform = useMemo(() => {
      if (!transform) return null
      if (lockAxis === 'x') return { ...transform, y: 0 }
      if (lockAxis === 'y') return { ...transform, x: 0 }
      return { ...transform }
    }, [transform, lockAxis])

    const style = useMemo(() => {
      const zIndex = resolvedTransform ? 1 : 'auto'
      const position = resolvedTransform ? 'relative' : 'unset'
      const itemStyle: CSSProperties = {
        position,
        touchAction: 'none',
        zIndex,
        transform: resolvedTransform ? `translate3d(${resolvedTransform.x}px, ${resolvedTransform.y}px, 0)` : 'none',
        transition: `${resolvedTransform ? 'all 200ms ease' : ''}`,
      }
      const dragStyle = {
        transition,
        opacity: '0.8',
        transform: `translate3d(${resolvedTransform?.x || 0}px, ${resolvedTransform?.y || 0}px, 0)`,
      }

      const computedStyle = isDragging
        ? {
            ...itemStyle,
            ...dragStyle,
            ...props.style,
          }
        : {
            ...itemStyle,
            ...props.style,
          }

      return computedStyle
    }, [isDragging, resolvedTransform, transition, props.style])

    return (
      <SortableItemProvider value={sortable}>
        {
          Component({
            ...restProps,
            style,
            ref: setNodeRef,
          } as unknown as T) as ReactElement
        }
      </SortableItemProvider>
    )
  }
}

export function SortableHandle<T extends HTMLAttributes<HTMLElement>>(Component: ReactFC<T>): ReactFC<T> {
  return function SortableHandleComponent(props: T) {
    const { attributes, listeners } = useSortableItem()
    return <Component {...props} {...attributes} {...listeners} />
  }
}
