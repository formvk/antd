# SelectTable

表格选择组件，以表格形式展示候选数据并勾选值，字段值为勾选行的主键（或整行数据），支持单选、多选与搜索。

<demo react="../demos/select-table.tsx" title="SelectTable 示例" description="多选搜索、自定义过滤排序与单选取值，下方实时展示字段值" />

## 何时使用

- 候选项本身是结构化数据，需要展示多列信息后再选择，如选择商品、订单、成员。
- 需要在选择前进行搜索、过滤或排序时。
- 只需要简单枚举选择时，[Select](/components/select) 更轻量。

## 属性

候选数据通过 Schema 的 `enum` 指定，数组项直接作为表格行记录，不再通过 `componentProps.dataSource` 传入。

继承 antd [`TableProps`](https://ant.design/components/table-cn#api)，并扩展：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mode` | `'multiple' \| 'single'` | `'multiple'` | 单选 / 多选 |
| `optionAsValue` | `boolean` | `false` | 为 `true` 时以整行数据作为字段值，否则只取主键 |
| `valueType` | `'all' \| 'parent' \| 'child' \| 'path'` | `'all'` | 树形数据的取值方式 |
| `showSearch` | `boolean` | `false` | 是否显示搜索框 |
| `searchProps` | `SearchProps` | — | 搜索框属性 |
| `primaryKey` | `string \| ((record) => string)` | `'key'` | 主键字段名或取值函数 |
| `filterOption` | `boolean \| ((keyword, option) => boolean)` | — | 是否过滤或自定义搜索过滤 |
| `filterSort` | `(a, b) => number` | — | 搜索结果排序 |
| `onSearch` | `(keyword) => void` | — | 搜索回调，用于受控远程搜索 |
| `onChange` | `(value, options) => void` | — | 选择变化回调 |

## 列组件

`Column` 的字段名与标题直接取自 Schema：属性 key 作为列的 `dataIndex` / `key`；列标题优先取 `componentProps.title`，未设置时回退到 Schema 的 `title`。`componentProps` 其余项用于传入 width、fixed 等 antd 列属性（`ColumnType`）。

## 用法

```tsx
import { Column, FormItem, SelectTable } from '@formvk/antd'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  voidComponents: { FormItem, Column },
  arrayComponents: { SelectTable },
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  users: f.SelectTable(
    f.Object({
      name: f.Column({
        title: '姓名',
      }),
    }),
    {
      enum: [
        { key: 1, name: 'Alice' },
        { key: 2, name: 'Bob' },
      ],
      componentProps: {
        showSearch: true,
      },
    }
  ),
})
```

单选时设置 `componentProps.mode: 'single'`，值为主键；设置 `optionAsValue: true` 时值为整行数据。

## 主题 Token

可通过 `theme.components.SelectTable` 覆写，配置方式见 [FormItem 的主题 Token](/components/form-item#主题-token)：

| Token | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `searchMarginBottom` | `number` | `marginXS` | 搜索框与表格之间的下间距 |
