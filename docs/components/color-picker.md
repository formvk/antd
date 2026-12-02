# ColorPicker

颜色选择器，基于 antd `ColorPicker` 封装。字段值统一存 hex 字符串，阅读态自动切换为 `TextColorPicker`。

<demo react="../demos/color-picker.tsx" title="基础用法与可清空" description="含 readPretty 阅读态，以 Tag 展示颜色" />

## 何时使用

- 选择主题色、标签色等颜色值。
- 字段值需要落库为十六进制字符串时，组件会自动把 antd 的 `AggregationColor` 转换为 hex。

## 属性

继承 antd [`ColorPickerProps`](https://ant.design/components/color-picker-cn#api)，未列出的属性与 antd `ColorPicker` 一致并原样透传。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `value` | `string` | 字段值，hex 字符串（如 `#1677ff`） |
| `onChange` | `(color, css) => void` | 由内核注入；内部转换为 hex 字符串写入字段 |
| `showText` | `boolean` | 是否在触发器上展示颜色文本 |
| `allowClear` | `boolean` | 是否允许清空 |
| `disabled` | `boolean` | 禁用 |

## 阅读态

`readPretty` 模式下自动切换为 `TextColorPicker`，以带背景色的 Tag 展示颜色值与色块；值为空时展示 `previewTextPlaceholder`。
