# EllipsisText

单行省略文本：内容超出容器宽度时以省略号展示，悬停时通过 Tooltip 展示完整内容；内容未溢出时不触发 Tooltip。

<demo react="../demos/ellipsis-text.tsx" title="溢出省略 / 未溢出 / 自定义 Tooltip" description="固定宽度容器内对比溢出与未溢出行为" />

## 何时使用

- 在表格列、卡片标题、列表项等宽度受限的区域展示长文本。
- 希望溢出时可以查看完整内容，但不想让文本换行占用多行空间。

## 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | 需要展示的文本内容，同时作为 Tooltip 的完整内容 |
| `tooltipProps` | `TooltipProps` | — | 透传给 antd Tooltip，可配置 `placement` 等 |
| `style` | `CSSProperties` | — | 省略容器的行内样式，会与内置的省略样式合并 |

## 说明

- 通过 `ResizeObserver` 同时监听容器与内容尺寸，容器宽度、文案或字体变化后会自动重新测量。
- 是否溢出按容器的 `scrollWidth` 与 `clientWidth` 判断，避免浮点宽度差导致误判。
- 容器宽度为 `0`（如隐藏状态）时不会判定为溢出。
