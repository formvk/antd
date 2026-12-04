# Segmented

分段控制器，字段值绑定选中项的 `value`，通过 Schema 的 `enum` 生成选项；阅读态自动切换为 `TextSelect`。

<demo react="../demos/segmented.tsx" title="选项 / 块级展示 / 尺寸 / 阅读态" description="enum 生成选项，componentProps 控制 block 与 size，含 readPretty 阅读态" />

## 何时使用

- 在少量互斥选项间切换，且选项本身可以完整平铺展示时。
- 相比 [RadioGroup](/components/radio)，更强调「当前视图 / 过滤条件」的切换语义。

## 属性

继承 antd [`SegmentedProps`](https://ant.design/components/segmented-cn#api)，未列出的属性原样透传。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `options` | `{ label, value, icon? }[]` | 选项数据 |
| `dataSource` | `{ label, value, icon? }[]` | 本包映射属性，等价于 `options`；Schema 的 `enum` 会自动注入 |
| `block` | `boolean` | 是否撑满父容器宽度 |
| `size` | `'small' \| 'middle' \| 'large'` | 控件尺寸 |
| `value` | `any` | 当前选中值，由内核注入 |
| `onChange` | `(value) => void` | 值变化回调，由内核注入 |

## 阅读态

`readPretty` 模式下自动切换为 [TextSelect](/components/preview-text)，将选中项以 Tag 回显。
