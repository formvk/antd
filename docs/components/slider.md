# Slider

滑动输入条，基于 antd `Slider` 封装。阅读态自动切换为 `TextSlider`。

<demo react="../demos/slider.tsx" title="单值 / 范围 / 禁用" description="含 readPretty 阅读态，范围值以 ~ 连接展示" />

## 何时使用

- 在连续或离散区间内选择数值，且希望直观展示当前值所处区间。
- 范围选择（`range: true`）时字段值为 `[number, number]`。

## 属性

继承 antd [`SliderProps`](https://ant.design/components/slider-cn#api)，未列出的属性与 antd `Slider` 一致并原样透传。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `min` / `max` | `number` | 最小值 / 最大值 |
| `step` | `number` | 步长 |
| `range` | `boolean` | 双滑块范围选择，字段值为数组 |
| `marks` | `Record<number, ReactNode>` | 刻度标记 |
| `disabled` | `boolean` | 禁用 |

## 阅读态

`readPretty` 模式下自动切换为 `TextSlider`：单值直接展示数字，范围值以 `~` 连接（如 `20~60`）；值为空时展示 `previewTextPlaceholder`。
