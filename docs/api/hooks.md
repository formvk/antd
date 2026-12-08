# Hooks

Hooks 用于自定义字段组件、装饰器、数组组件与表格渲染器扩展，全部从包入口导出：

```tsx
import { useFormLayout, useArray, usePrefixCls } from '@formvk/antd'
```

## 布局

### useFormLayout

```ts
function useFormLayout(): IFormLayoutContext
```

合并 [FormLayout](/components/form-layout) 的深层与浅层上下文（浅层优先），返回当前字段从外层继承的布局配置。未包裹在 `Form` / `FormLayout` 内时返回空对象。

常见返回字段：`layout`、`labelWidth`、`wrapperWidth`、`labelCol`、`wrapperCol`、`labelAlign`、`wrapperAlign`、`labelWrap`、`wrapperWrap`、`size`、`variant`、`colon`、`requiredMark`、`feedbackLayout`、`tooltipLayout`、`classNames`、`styles`。

```tsx
import { useFormLayout } from '@formvk/antd'

export const CurrentLayout = () => {
  const layout = useFormLayout()
  return (
    <span>
      当前布局：{layout.layout}，label 宽度：{layout.labelWidth ?? 'auto'}
    </span>
  )
}
```

### useFormItemLayout

```ts
function useFormItemLayout(props: IFormItemProps): IFormItemProps
```

把单个 FormItem 的 props 与布局上下文合并成最终配置，并补齐默认值：`layout` 默认 `horizontal`，`feedbackLayout` 默认 `loose`，`tooltipLayout` 默认 `icon`，`tooltipIcon` 默认问号图标，其余布局项按「props → 布局上下文 → 默认值」的优先级取值。

自定义装饰器时可直接复用：

```tsx
import { BaseItem, useFormItemLayout } from '@formvk/antd'
import type { IFormItemProps } from '@formvk/antd'

export const MyDecorator = (props: IFormItemProps) => {
  const layout = useFormItemLayout(props)
  return <BaseItem {...layout} />
}
```

### useFormGrid

```ts
function useFormGrid(): Grid<HTMLElement> | null
```

读取 [FormGrid](/components/form-grid) 的上下文实例，可在 FormGrid 子树内获取栅格布局能力；未包裹在 FormGrid 内时返回 `null`。上下文由内核 `createContextHook` 创建。

## 数组

以下 Hooks 依赖 [ArrayBase](/components/array-base) 提供的上下文，必须在其子树内使用。

### useArray

```ts
function useArray(): IArrayBaseContext | null
```

返回 `{ props, field, schema }`：`props` 为 ArrayBase 配置，`field` 为数组字段实例，`schema` 为数组 schema。上下文不存在时返回 `null`。

### useIndex

```ts
function useIndex(index?: number): number
```

获取当前数组项下标：优先取 ItemContext 提供的值，其次使用入参，最后回退到 `0`。

### useRecord

```ts
function useRecord(record?: any): any
```

读取当前数组项的数据：优先取 ItemContext 提供的记录，否则使用入参。

```tsx
import { useRecord } from '@formvk/antd'

export const ItemTitle = () => {
  const record = useRecord()
  return <span>{record?.name}</span>
}
```

## 尺寸测量

### useOverflow

```ts
function useOverflow<Container extends HTMLElement, Content extends HTMLElement>(): {
  overflow: boolean
  containerRef: (node: Container | null) => void
  contentRef: (node: Content | null) => void
}
```

通过 `ResizeObserver` 监听容器与内容的尺寸变化，用 `scrollWidth > clientWidth` 判断内容是否被省略号裁剪。返回的 ref 为回调 ref，节点重建（如布局切换）时会自动重新观察。

```tsx
import { Tooltip } from 'antd'
import type { ReactNode } from 'react'
import { useOverflow } from '@formvk/antd'

export const Ellipsis = (props: { children?: ReactNode }) => {
  const { overflow, containerRef, contentRef } = useOverflow<HTMLDivElement, HTMLSpanElement>()
  return (
    <Tooltip title={overflow ? props.children : undefined}>
      <div ref={containerRef} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        <span ref={contentRef}>{props.children}</span>
      </div>
    </Tooltip>
  )
}
```

## 上下文与工具

### usePrefixCls

```ts
function usePrefixCls(tag?: string, props?: { prefixCls?: string }): string
```

基于 antd `ConfigProvider` 的 `getPrefixCls` 生成类名前缀；上下文未提供时回退到 `props.prefixCls ?? 'ant-' + tag`。

### useConfig

```ts
function useConfig(): ConfigConsumerProps
```

读取 antd `ConfigProvider` 的上下文值，如 `locale`、`theme`、`getPrefixCls` 等。

```tsx
import { useConfig } from '@formvk/antd'

export const LocaleText = () => {
  const config = useConfig()
  return <span>{config.locale?.locale ?? 'unknown'}</span>
}
```

### usePlaceholder

```ts
function usePlaceholder(value?: any): any
```

值有效且不为空字符串时返回 `value`，否则返回占位符上下文的内容（默认 `N/A`）。同时导出 `Placeholder` Provider，上下文由内核 `createContextHook` 创建：

```tsx
import { Placeholder } from '@formvk/antd'

<Placeholder value="--">
  <Text value={undefined} />
</Placeholder>
```

### useClickAway

```ts
function useClickAway(
  onClickAway: (event: MouseEvent | TouchEvent) => void,
  target: BasicTarget | BasicTarget[],
  eventName?: string
): void
```

点击目标元素外部时触发回调，默认监听 `click`，绑定在 `document` 上并在卸载时自动解绑。

`target` 支持 DOM 元素、`ref` 对象、返回元素的函数或它们组成的数组：

```tsx
import { useRef, useState } from 'react'
import { useClickAway } from '@formvk/antd'

export const Dropdown = () => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useClickAway(() => setOpen(false), ref)
  return <div ref={ref}>...</div>
}
```

## 拖拽

### useSortableItem

```ts
function useSortableItem(): Partial<ISortableItemContext>
```

读取 [SortableElement](/api/shared#sortableelement) 提供的 dnd-kit 上下文，包含 `attributes`、`listeners`、`setNodeRef`、`transform`、`transition`、`isDragging`。通常与 `SortableHandle` 搭配，在自定义拖拽手柄中展开 `attributes` 与 `listeners`。

## 表格渲染器

表格渲染器相关 Hooks 从 `@formvk/antd` 导出，需在 `CrudTable` 或 `TableRenderProvider` 子树内使用。表格模型本身由内核 `TableProvider` / `useTable` 管理，`TableModelProvider` 在其上补充占位符与表达式作用域。

| Hook | 签名 | 说明 |
| --- | --- | --- |
| `useTableRenderContext` | `() => TableRenderContextValue<Model>` | 读取完整上下文；缺少上下文时抛出错误 |
| `useTableModel` | `() => Model` | 读取表格模型（内核 `useTable`） |
| `useTableScope` | `(scope?: Record<string, unknown>) => object` | 合并上下文 scope、组件 scope 与 `$table` / `$state` |
| `useTableRenderProps` | `(props: ColumnRenderProps) => RenderProps` | 在渲染器参数中合并 `scope`、`text`、`record`、`index`、`table`、`$state` |
| `useTablePlaceholder` | `(value?: ReactNode) => ReactNode` | 值有效时返回值，否则取上下文占位符，最后回退 `--` |

```tsx
import { useTablePlaceholder } from '@formvk/antd'

export const StatusCell = (props: { value?: string }) => {
  const placeholder = useTablePlaceholder(props.value)
  return <span>{props.value || placeholder}</span>
}
```

同时导出 `TableRenderProvider`、`TableModelProvider` 以及 `TableRenderContextValue`、`TableRenderProviderProps`、`TableModelProviderProps` 类型。需要在自定义组件中直接读取表格模型时，可使用内核的 `useTable`。

## useToken

```ts
function useToken(): { token: GlobalToken; hashId: string; theme: ThemeConfig }
```

直接复用 antd 的 `theme.useToken`，用于在自定义组件中读取当前主题 token、`hashId` 与主题配置。
