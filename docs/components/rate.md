# Rate

评分组件，基于 antd `Rate` 封装。阅读态自动切换为 `TextRate`，以禁用态星星展示评分。

<demo react="../demos/rate.tsx" title="基础评分 / 半星 / 自定义图标" description="含 readPretty 阅读态" />

## 何时使用

- 收集用户对内容、服务的评分。
- 需要半星精度时开启 `allowHalf`。

## 属性

继承 antd [`RateProps`](https://ant.design/components/rate-cn#api)，未列出的属性与 antd `Rate` 一致并原样透传。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `count` | `number` | 星星总数，默认 5 |
| `allowHalf` | `boolean` | 是否允许半星 |
| `character` | `ReactNode` | 自定义字符 |
| `disabled` | `boolean` | 禁用 |

## 阅读态

`readPretty` 模式下自动切换为 `TextRate`，以禁用态 `Rate` 展示当前评分，保留 `count`、`allowHalf`、`character` 的显示效果；值为空时展示 `previewTextPlaceholder`。
