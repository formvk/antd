# ArrayTable

可编辑表格形态的数组组件，列通过 `Column` 声明，适合字段规整、数据量较大的对象数组。

<demo react="../demos/array-table.tsx" title="ArrayTable 示例" description="列声明、操作列、分页与排序" />

## 何时使用

- 每条记录结构完全一致、字段以列的形式对比查看更清晰时。
- 需要分页、固定操作列、拖拽排序行等表格能力时。
- 记录内字段差异大或需要复杂布局时，[ArrayCards](/components/array-cards) 等形态更合适。

## 属性

继承 antd [`TableProps`](https://ant.design/components/table-cn#api)，常用属性：

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `pagination` | `PaginationProps \| false` | 分页配置，传 `false` 关闭分页 |
| `bordered` | `boolean` | 是否带边框 |
| `scroll` | `object` | 滚动配置，如 `{ x: '100%' }` |
| `size` | `'small' \| 'middle' \| 'large'` | 表格尺寸 |

通用数组属性（`disabled` / `onAdd` / `onCopy` / `onRemove` / `onMoveUp` / `onMoveDown`）见 [ArrayBase](/components/array-base#数组属性)。

> 内核会向字段组件注入 `onChange`，其参数签名与 antd Table 的 `onChange` 不同。为避免分页、筛选、排序参数被写入数组字段值，ArrayTable 内部会屏蔽 Table 的 `onChange`；`columns`、`dataSource`、`components`、`rowKey` 由组件根据 schema、数组字段值与内核 `recordKey` 生成，不支持通过属性传入。行 key 规则见 [ArrayBase 数组项稳定键](/components/array-base#数组项稳定键-recordkey)。

## 列组件与操作组件

| 组件 | 说明 |
| --- | --- |
| `Column` | 列容器，`componentProps` 同 antd `ColumnType` |
| `ArrayTableAddition` | 表格底部的新增按钮 |
| `Index` | 序号列内容 |
| `SortHandle` | 拖拽排序手柄 |
| `Remove` | 删除按钮 |
| `MoveUp` / `MoveDown` | 上移 / 下移按钮 |
| `Copy` | 复制按钮 |

## 用法

```tsx
const schema = createSchema({
  users: f.ArrayTable(
    f.Object({
      name: f.Column({
        title: '姓名',
        componentProps: { width: 180 },
        properties: { name: f.Input({ required: true }) },
      }),
      actions: f.Column({
        title: '操作',
        componentProps: { width: 160, fixed: 'right' },
        properties: {
          action: f.FormItem({
            properties: {
              remove: f.Remove({ content: '删除' }),
              up: f.MoveUp(),
              down: f.MoveDown(),
            },
          }),
        },
      }),
    }),
    {
      componentProps: { pagination: { pageSize: 2 } },
      properties: {
        add: f.ArrayTableAddition({ content: '新增一行' }),
      },
    }
  ),
})
```

## 主题 Token

可通过 `theme.components.ArrayTable` 覆写，配置方式见 [FormItem 的主题 Token](/components/form-item#主题-token)：

| Token | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `helpBackgroundColor` | `string` | `colorBgBase` | 单元格内校验提示的背景色 |
| `helpBorderRadius` | `number` | `3` | 单元格内校验提示的圆角 |
| `helpShadow` | `string` | `0 0 10px colorBorder` | 单元格内校验提示的阴影 |

## 注意事项

- `SortHandle` 配合 `Index` 可实现拖拽排序；操作列建议设置 `fixed: 'right'`，横向滚动时保持可见。
- 列的字段名与标题直接取自 Schema：属性 key 作为列的 `dataIndex` / `key`；列标题优先取 `componentProps.title`，未设置时回退到 Schema 的 `title`，无需重复声明。
