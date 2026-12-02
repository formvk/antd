# ArrayCards

卡片形态的数组组件，每个元素渲染为一张 antd `Card`，操作组件自动归集到卡片右上角。

<demo react="../demos/array-cards.tsx" title="ArrayCards 示例" description="卡片标题、序号、删除与新增" />

## 何时使用

- 数组项包含的字段较多，希望以卡片视觉边界区分每一项。
- 项数不多、希望突出每条记录的独立性时。

## 属性

继承 antd [`CardProps`](https://ant.design/components/card-cn#api)，常用属性：

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 卡片标题，缺省时取字段 `title` |
| `renderTitle` | `(field: ArrayField, index: number) => ReactNode` | 自定义卡片标题，优先于 `title` / 字段 `title` |
| `extra` | `ReactNode` | 卡片右上角内容，与操作组件组合渲染 |
| `bordered` | `boolean` | 是否带边框 |
| `size` | `'default' \| 'small'` | 卡片尺寸 |

数组项 key 由数组 Schema 的 `recordKey` 控制，见 [ArrayBase](/components/array-base#数组项稳定键-recordkey)。

通用数组属性（`disabled` / `onAdd` / `onCopy` / `onRemove` / `onMoveUp` / `onMoveDown`）见 [ArrayBase](/components/array-base#数组属性)。

## 用法

```tsx
const schema = createSchema({
  users: f.ArrayCards(
    f.Object({
      index: f.Index(),
      name: f.Input({ title: '姓名' }),
      remove: f.Remove({ content: '删除' }),
    }),
    {
      properties: {
        add: f.Addition({ content: '新增卡片' }),
      },
    }
  ),
})
```

`Index` 与 `Remove` 等操作组件会自动渲染到卡片标题 / 右上角区域。

自定义标题时，在 `componentProps` 中传入 `renderTitle`：

```tsx
componentProps: {
  renderTitle: (field, index) => `第 ${index + 1} 项`,
}
```

## 主题 Token

可通过 `theme.components.ArrayCards` 覆写，配置方式见 [FormItem 的主题 Token](/components/form-item#主题-token)：

| Token | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `itemMarginBottom` | `number` | `10` | 卡片之间的下间距 |
