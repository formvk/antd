# ArrayBase

数组组件的底层基座，提供数组字段的上下文与一组操作组件。`ArrayItems`、`ArrayCards`、`ArrayCollapse`、`ArrayTabs`、`ArrayTable` 都基于 `ArrayBase` 与下列操作组件组合而成，一般只在自定义数组组件时直接使用。

<demo react="../demos/array-base.tsx" title="ArrayBase 操作组件示例" description="以 ArrayItems 为容器组合 Index、SortHandle、Copy、Remove、MoveUp、MoveDown 与 Addition，展示 ArrayBase 的操作回调与 disabled" />

## 何时使用

- 内置的五种数组形态都不满足设计时，基于 `ArrayBase` 自定义数组渲染。
- 只需要选择现成形态时，直接使用 [ArrayItems](/components/array-items) 等上层组件。

## items 为数组（元组）

数组 Schema 的 `items` 除单个 schema 外，也支持传入 schema 数组，按数组下标匹配每一项：

```tsx
const schema = createSchema({
  contacts: f.ArrayItems([
    f.Object({ name: f.Input({ title: '姓名' }) }),
    f.Object({ email: f.Input({ title: '邮箱' }) }),
  ]),
})
```

- `ArrayItems`、`ArrayCards`、`ArrayCollapse`、`ArrayTabs` 按索引取对应 schema 渲染；索引超出元组长度时由 `itemSchemaMode` 决定取用方式。
- `ArrayTable` / `SelectTable` 会合并元组中各 schema 声明的 `Column` 列，不支持逐项取用策略。

### itemSchemaMode

索引在元组长度内始终按位置取 `items[index]`，只有越界时才区分策略。通过数组容器的 `componentProps` 传入，适用于 `ArrayItems` / `ArrayCards` / `ArrayCollapse` / `ArrayTabs`：

| 值 | 说明 |
| --- | --- |
| `'first'` | 默认。越界项复用 `items[0]` |
| `'loop'` | 越界项按 `items[index % items.length]` 循环取用，即 `0101…` 交替 |

<demo react="../demos/array-tuple-mode.tsx" title="itemSchemaMode 对比" description="4 条数据配 2 元素元组：first 从第 3 项起始终渲染姓名，loop 则姓名、邮箱交替" />

```tsx
const schema = createSchema({
  contacts: f.ArrayItems(
    [f.Object({ name: f.Input({ title: '姓名' }) }), f.Object({ email: f.Input({ title: '邮箱' }) })],
    { componentProps: { itemSchemaMode: 'loop' } }
  ),
})
```

## 成员

| 成员 | 说明 |
| --- | --- |
| `ArrayBase` | 数组上下文的根容器 |
| `ArrayBaseItem` | 列表项上下文容器，向下提供 `index` 与 `record` |
| `Addition` | 新增按钮 |
| `Remove` | 删除按钮 |
| `Copy` | 复制按钮，在当前项后插入一份副本；默认移除副本的 `recordKey` 字段 |
| `MoveUp` | 上移按钮 |
| `MoveDown` | 下移按钮 |
| `Index` | 当前项序号，渲染为 `#1.` 形式 |
| `SortHandle` | 拖拽排序手柄，配合 dnd-kit 使用 |
| `useArray` | 读取数组上下文（`field`、`schema` 与 `props`） |
| `useIndex` | 读取当前项索引 |
| `useRecord` | 读取当前项数据 |

## 数组属性

antd 参考：[Form.List](https://ant.design/components/form-cn#formlist)。

通过数组容器的 `componentProps` 传入，对所有数组组件通用：

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `disabled` | `boolean` | 禁用全部操作 |
| `onAdd` | `(index: number) => void` | 新增后触发，参数为新项索引 |
| `onCopy` | `(index: number) => void` | 复制后触发，参数为插入位置索引 |
| `onRemove` | `(index: number) => void` | 删除后触发 |
| `onMoveUp` | `(index: number) => void` | 上移后触发 |
| `onMoveDown` | `(index: number) => void` | 下移后触发 |

### ArrayBaseItem 额外属性

除 `index`、`record` 外，`ArrayBaseItem` 的 `key` 建议使用字段的 `getRecordKey(index)` 生成，保证增删、排序后列表项身份稳定。

### 数组项稳定键 recordKey

`recordKey` 是数组 Schema 节点的字段属性（不是 `componentProps`），用于为数组项生成稳定 key：

```tsx
f.ArrayCards(f.Object({ id: f.Input(), name: f.Input() }), {
  recordKey: 'id', // 或 (record, index) => record.id ?? index
})
```

| 形式 | 说明 |
| --- | --- |
| `string` | 取数组项上的同名字段；取不到字符串或数字时回退索引 |
| `(record, index) => string \| number` | 自定义取值函数 |

配置后可通过字段方法 `field.getRecordKey(index)` 读取；未配置时返回索引。

### Copy 与 recordKey

`Copy` 默认会克隆整条记录，其中包含 `recordKey` 对应的字段。为保证副本的 key 唯一，组件在未提供 `copyRecord` 且 `recordKey` 为字符串时，会删除副本上的该字段，副本回退到索引 key；需要在复制后立即获得稳定 key 时，使用 `copyRecord` 生成新记录。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `copyRecord` | `(record, index) => any` | 自定义副本数据，返回要插入的记录；提供后不再自动处理 key |

```tsx
f.Copy({
  content: '复制',
  componentProps: {
    copyRecord: record => ({ ...record, id: createId() }),
  },
})
```

`recordKey` 为函数时无法推断对应字段，需要自行通过 `copyRecord` 生成新 key。

### Addition 额外属性

`Addition` 基于 antd `Button`，按钮文案通过 schema 的 `content` 设置，`title` 不再用于渲染文案。除 `icon`、`disabled` 外还支持：

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `method` | `'push' \| 'unshift'` | 新增方式，默认追加到末尾，`unshift` 插入到开头 |
| `defaultValue` | `any` | 新项的初始值；不传时按 Schema 自动推导（数组为 `[]`、对象为 `{}`） |

其余操作组件（`Remove` / `Copy` / `MoveUp` / `MoveDown`）同样通过 schema 的 `content` 设置文案，并支持 `icon`、`disabled` 与 antd `Button` 的其余属性。

## 自定义数组组件

```tsx
import { ArrayBase, ArrayBaseItem, useArray } from '@formvk/antd'

// ArrayBase 内部通过 useField / useFieldSchema 读取当前数组字段，
// 消费上下文的组件必须放在 ArrayBase 的子树中
const MyArrayItems = () => {
  const array = useArray()
  if (!array) return null
  return (
    <>
      {array.field.value?.map((_, index) => (
        <ArrayBaseItem key={array.field.getRecordKey(index)} index={index} record={array.field.value[index]}>
          ...
        </ArrayBaseItem>
      ))}
    </>
  )
}

const MyArray = props => (
  <ArrayBase {...props}>
    <MyArrayItems />
  </ArrayBase>
)
```

## 主题 Token

可通过 `theme.components.ArrayBase` 覆写，配置方式见 [FormItem 的主题 Token](/components/form-item#主题-token)：

| Token | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `sortHandleColor` | `string` | `'#888'` | `SortHandle` 拖拽手柄图标颜色 |
| `actionPadding` | `string` | `'0 0 0 6px'` | `Copy` / `Remove` / `MoveUp` / `MoveDown` 按钮内边距 |

## 注意事项

- 操作组件通过上下文自动获取当前项索引，无需手动传 `index`。
- 字段 `pattern` 不是 `editable` 时，`SortHandle`、`Remove`、`Copy`、`MoveUp`、`MoveDown` 会自动隐藏；`Addition` 在 `editable` / `disabled` 下保留。
