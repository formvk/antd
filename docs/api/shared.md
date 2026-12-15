# Shared 工具与类型

`shared` 是组件内部复用的工具与类型集合，现已从包入口统一导出，可用于自定义组件、自定义数组组件、渲染器与主题扩展：

```tsx
import { getArrayItemSchema, SortableElement, genStyleHook } from '@formvk/antd'
```

## 数组

### getArrayItemSchema

```ts
function getArrayItemSchema(
  items: Schema['items'] | undefined,
  index: number,
  mode: ArrayItemSchemaMode = 'first'
): Schema | undefined
```

按数组项下标取 schema：

- `items` 为单个 schema 时直接返回；
- 下标在元组长度内时按位置返回；
- 下标越界时，`first` 回退到第一项，`loop` 按 `index % items.length` 循环取项。

```tsx
import { getArrayItemSchema } from '@formvk/antd'

const itemSchema = getArrayItemSchema(schema.items, index, 'loop')
```

### ArrayItemSchemaMode

```ts
type ArrayItemSchemaMode = 'first' | 'loop'
```

数组项 schema 超出元组长度时的取用策略，默认 `first`。

### ArrayTitleRender

```ts
type ArrayTitleRender = (field: ArrayField, index: number) => ReactNode
```

数组项标题的渲染函数；返回 `null` / `undefined` 时不渲染标题内容。

## 组件识别

### isComponentOf

```ts
function isComponentOf(component: unknown, keyword: string): boolean
```

判断 `schema.component` 是否指向某类内置组件（如 `Column`、`Addition`、`TabPane`）。兼容三种 `component` 形态：

| 形态 | 判断方式 |
| --- | --- |
| 注册名字符串（如 `SelectTable.Column`） | 字符串包含 `keyword` |
| 组件引用（函数 / memo / forwardRef） | 按 `displayName` 或 `name` 包含 `keyword` |
| Mustache 表达式字符串 | 渲染前无法确定组件，按不匹配处理 |

```tsx
import { isComponentOf } from '@formvk/antd'

const isColumn = isComponentOf(schema.component, 'Column')
```

## 日期

### dayjsable

```ts
function dayjsable(value: ConfigType, format?: string): Dayjs
function dayjsable(value: ConfigType[], format?: string): Dayjs[]
```

把表单存储的日期值转换为 dayjs 对象。先按指定 `format` 解析，失败后再按 dayjs 默认规则解析；仍失败时原样返回，数组会逐项转换。

```tsx
import { dayjsable } from '@formvk/antd'
import type { Dayjs } from 'dayjs'

const value = dayjsable(field.value, 'YYYY-MM-DD') as Dayjs
```

### formatDayjsValue

```ts
function formatDayjsValue(
  value: any,
  format: string | string[] | ((date: Dayjs) => string),
  placeholder?: string
): string | string[]
```

把 dayjs 值格式化为表单存储的字符串。`format` 支持单个格式、按数组下标匹配的格式数组，或自定义格式化函数；值为空时返回 `placeholder`。

```tsx
import { formatDayjsValue } from '@formvk/antd'

const value = formatDayjsValue(rangeValue, ['YYYY-MM-DD', 'HH:mm'], '')
```

## 属性

### pickDataProps

```ts
function pickDataProps(props?: Record<string, any>): Record<string, any>
```

提取 key 以 `data-` 开头的属性，返回新对象，常用于把 `data-*` 透传到根节点。

```tsx
<div {...pickDataProps(props)} />
```

## 拖拽排序

### SortableRoot

```tsx
interface ISortableRootProps {
  accessibility?: { container?: Element }
  onSortStart?: (event: DragStartEvent) => void
  onSortEnd?: (event: { oldIndex: number; newIndex: number }) => void
}
```

只提供 dnd-kit 的 `DndContext`，不产生额外 DOM 包裹。`onSortEnd` 会把 dnd-kit 的 id 转换为从 `0` 开始的下标。

### SortableItems

```tsx
interface ISortableItemsProps {
  list: any[]
  start?: number
}
```

只提供 `SortableContext`，不产生额外 DOM 包裹。`list` 的长度用于生成可排序 id（`start + index + 1`），`start` 默认 `0`。

### SortableContainer

```ts
function SortableContainer<T extends HTMLAttributes<HTMLElement>>(
  Component: ReactFC<T>
): ReactFC<ISortableContainerProps & T>
```

把目标组件包装成「`SortableRoot` + `SortableItems` + 组件」的组合，额外接收 `list`、`start`、`accessibility`、`onSortStart`、`onSortEnd`。

### SortableElement

```ts
function SortableElement<T extends HTMLAttributes<HTMLElement>>(
  Component: ReactFC<T>
): ReactFC<T & ISortableElementProps>

interface ISortableElementProps {
  index?: number
  lockAxis?: 'x' | 'y'
}
```

把目标组件包装为可拖拽项：通过 `useSortable` 绑定节点与位移样式，并向子树注入 `useSortableItem` 上下文。`index` 用于生成排序 id，默认 `0`；`lockAxis` 可锁定单轴拖动。

### SortableHandle

```ts
function SortableHandle<T extends HTMLAttributes<HTMLElement>>(
  Component: ReactFC<T>
): ReactFC<T>
```

把目标组件包装成拖拽手柄，自动展开 `useSortableItem` 提供的 `attributes` 与 `listeners`。

```tsx
import { SortableContainer, SortableElement, SortableHandle } from '@formvk/antd'

const Handle = SortableHandle(() => <span>⋮⋮</span>)
const Item = SortableElement((props: { children?: ReactNode }) => (
  <li>
    {props.children}
    <Handle />
  </li>
))
const List = SortableContainer((props: { children?: ReactNode }) => <ul>{props.children}</ul>)

<List
  list={data}
  onSortEnd={({ oldIndex, newIndex }) => {
    const next = [...data]
    const [moved] = next.splice(oldIndex, 1)
    next.splice(newIndex, 0, moved)
    setData(next)
  }}
>
  {data.map((item, index) => (
    <Item key={item.id} index={index}>
      {item.name}
    </Item>
  ))}
</List>
```

### 类型

| 类型 | 说明 |
| --- | --- |
| `ISortableRootProps` | `SortableRoot` 的 props |
| `ISortableContainerProps` | `ISortableRootProps` + `list` + `start` |
| `ISortableElementProps` | `index` + `lockAxis` |

## 样式

### genStyleHook

```ts
type GenStyleHook = <C extends keyof ComponentTokenMap>(
  component: C | [C, string],
  styleFn: GenStyleFn<C>,
  getDefaultToken?: GetDefaultToken<C>
) => (prefixCls: string, rootCls?: string) => readonly [string, string]

const genStyleHook: GenStyleHook
```

直接复用 antd 的 `genStyleHooks`，内部已接通 `useToken`（含 CSS 变量 token map）、`usePrefix`、`useCSP`、reset/common 样式与 unitless 白名单。

```tsx
import { genStyleHook } from '@formvk/antd'

export const useStyle = genStyleHook('MyCard', token => ({
  [`${token.componentCls}`]: {
    color: token.colorPrimary,
    padding: token.padding,
  },
}))
```

### GenerateStyle

```ts
type GenerateStyle<
  ComponentToken extends object = TokenWithCommonCls<GlobalToken & AllComponentTokens>,
  ReturnType = CSSInterpolation
> = (token: ComponentToken, options?: StyleInfo) => ReturnType
```

样式函数类型。默认 token 为 antd 全局 token 与 `AllComponentTokens` 的合集，返回值默认为 `CSSInterpolation`。

```tsx
import type { GenerateStyle } from '@formvk/antd'

const genCardStyle: GenerateStyle = token => ({
  [`${token.componentCls}`]: {
    borderRadius: token.borderRadius,
  },
})
```

### StyleInfo

```ts
interface StyleInfo {
  hashId: string
  prefixCls: string
  rootPrefixCls: string
  iconPrefixCls: string
}
```

样式函数的第二个参数，透传当前样式作用域的类名前缀信息。

### TokenWithCommonCls

```ts
type TokenWithCommonCls<T> = T & {
  componentCls: string
  prefixCls: string
  iconCls: string
  antCls: string
  calc: (number: any) => AbstractCalculator
  max: (...values: (number | string)[]) => number | string
  min: (...values: (number | string)[]) => number | string
}
```

从 antd 内部 `antd/es/theme/internal` 重新导出的 token 类型工具，在 token 上补充类名前缀与 `calc` / `max` / `min` 样式工具。

## 主题 Token 类型

以下 token 类型同时用于 `ComponentTokenMap` 模块增强，因此可以直接在 antd `theme.components` 中按组件名配置，并获得类型提示。

### FormItemToken

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `labelRequiredMarkColor` | `string` | 必填项标记颜色 |
| `labelColor` | `string` | 标签颜色 |
| `labelFontSize` | `number` | 标签字体大小 |
| `labelHeight` | `number` | 标签高度 |
| `labelColonMarginInlineStart` | `number` | 标签冒号前间距 |
| `labelColonMarginInlineEnd` | `number` | 标签冒号后间距 |
| `itemMarginBottom` | `number` | 表单项间距 |
| `verticalLabelPadding` | `CSSProperties['padding']` | 垂直布局标签内边距 |

### FormHelpToken

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `helpColor` | `string` | 默认帮助文本颜色 |
| `helpErrorColor` | `string` | 错误态帮助文本颜色 |
| `helpWarningColor` | `string` | 警告态帮助文本颜色 |
| `helpSuccessColor` | `string` | 成功态帮助文本颜色 |

### ArrayBaseToken

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `sortHandleColor` | `string` | 拖拽手柄颜色 |
| `actionPadding` | `string` | 操作按钮内边距 |

### ArrayItemsToken

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `itemMarginBottom` | `number` | 卡片式条目间距 |
| `itemPadding` | `CSSProperties['padding']` | 卡片式条目内边距 |

### ArrayCardsToken

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `itemMarginBottom` | `number` | 条目间距 |

### ArrayCollapseToken

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `itemMarginBottom` | `number` | 条目间距 |

### ArrayTableToken

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `helpBackgroundColor` | `string` | 单元格内帮助信息背景色 |
| `helpBorderRadius` | `number` | 单元格内帮助信息圆角 |
| `helpShadow` | `string` | 单元格内帮助信息阴影 |

### EditableToken

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `actionColor` | `string` | 编辑 / 关闭按钮颜色 |

### SelectTableToken

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `searchMarginBottom` | `number` | 搜索区域下边距 |

### FormButtonGroupToken

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `stickyPadding` | `CSSProperties['padding']` | 吸底操作栏内边距 |

### 空 Token

`PreviewTextToken` 与 `FormGridToken` 当前没有组件级 token，类型为 `Record<never, never>`。

### AllComponentTokens

```ts
type AllComponentTokens = Partial<FormItemToken & FormHelpToken & /* ... */>
```

所有组件 token 的扁平合集，作为 `GenerateStyle` 默认 token 类型的来源。

### 配置主题

```tsx
import { ConfigProvider } from 'antd'
import type { FormItemToken } from '@formvk/antd'

const theme = {
  components: {
    FormItem: {
      labelColor: '#1677ff',
      itemMarginBottom: 16,
    } satisfies Partial<FormItemToken>,
  },
}

export const App = () => <ConfigProvider theme={theme}>...</ConfigProvider>
```
