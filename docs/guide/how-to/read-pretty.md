# 阅读态与详情页

本指南介绍如何把同一份 Schema 在「可编辑表单」与「只读详情」之间切换，以及如何控制空值占位与自定义阅读态渲染。

## 第一步：切换到阅读态

表单有四种交互模式：`editable`、`readOnly`、`disabled`、`readPretty`。阅读态通过 `pattern` 切换，支持表单级与字段级：

```tsx
// 1. 创建时指定
const form = createForm({ pattern: 'readPretty', values })

// 2. 运行时切换（属性是响应式的）
form.readPretty = true
form.pattern = 'editable'
```

字段级可以在 Schema 上声明 `readPretty: true`，或在联动中调用 `field.setPattern('readPretty')`。

## 第二步：了解哪些组件自带阅读态

下列字段组件通过 `mapReadPretty` 内置了阅读态组件，切换模式后自动渲染纯文本，无需改 Schema：

| 字段组件 | 阅读态组件 | 展示行为 |
| --- | --- | --- |
| `Input` / `TextArea` / `Password` / `AutoComplete` / `Mentions` / `Input.Search` / `Input.OTP` | `TextInput` | 纯文本 |
| `InputNumber` | `TextInputNumber` | 数字，保留 `formatter` |
| `Select` / `RadioGroup` / `CheckboxGroup` | `TextSelect` | 选项 label，多值以 Tag 展示 |
| `TreeSelect` | `TextTreeSelect` | 节点 title |
| `Cascader` | `TextCascader` | 路径以 `/` 连接，每个选中项以 Tag 展示 |
| `Slider` | `TextSlider` | 单值直接展示，范围值以 `~` 连接 |
| `Rate` | `TextRate` | 以禁用态星星展示评分 |
| `ColorPicker` | `TextColorPicker` | 以 Tag 展示颜色值与色块 |
| `DatePicker` / `DateRangePicker` | `TextDatePicker` / `TextDateRangePicker` | 按 `format` 格式化 |
| `TimePicker` / `TimeRangePicker` | `TextTimePicker` / `TextTimeRangePicker` | 按 `format` 格式化 |

`Select` / `TreeSelect` / `Cascader` 的阅读态支持 `maxTagCount`：传入数字时超出部分折叠为 `+N` 标签，hover 时通过 Popover 展示剩余标签；`'responsive'` 在阅读态下无法测量布局，按不限制处理。

`Switch`、`Transfer`、`Upload` 没有内置阅读态，`readPretty` 下仍渲染组件本身，需要自行用 `Text` 封装。

<demo react="../../demos/preview-text.tsx" title="Text 与占位符" description="切换 readPretty 查看占位与枚举回显" />

## 第三步：统一空值占位

空值（`undefined`、`null`、空字符串）默认展示 `N/A`。通过 `Form` 的 `previewTextPlaceholder` 统一设置整张表单的占位文案：

```tsx
<Form form={form} previewTextPlaceholder="—">
  <SchemaField schema={schema} />
</Form>
```

需要局部覆盖时，用 `Placeholder` 包裹子树：

```tsx
import { Placeholder, Text } from '@formvk/antd'

<Placeholder value="暂无">
  <Text value={undefined} />
</Placeholder>
```

## 第四步：自定义阅读态展示

直接使用 `Text` 家族组件渲染自定义详情字段，`usePlaceholder` Hook 可以在自定义组件中读取当前占位符：

```tsx
import { Text } from '@formvk/antd'

// 通用文本
<Text value={field.value} />
```

更常见的做法是给自定义业务组件通过 `mapReadPretty` 指定阅读态组件，详见[接入自定义组件](/guide/how-to/custom-component)。

## 内联编辑：Editable

如果需要在同一块区域内「默认只读、点击才编辑」，使用 [Editable](/components/editable) 装饰器或 `EditablePopover`，它会在字段层面自动切换 `editable` / `readPretty`，并在校验失败时保持编辑态。

## 注意事项

- 阅读态的枚举回显依赖字段的 `dataSource`（Schema 的 `enum`）或组件的 `options` / `treeData`，脱离数据源时无法把值还原成 label。
- `DatePicker` / `TimePicker` 在阅读态沿用编辑态的 `format`，修改格式会同时影响两个模式。
- 阅读态渲染机制的内部原理见[阅读态 Text 渲染机制](/guide/explanation/read-pretty-rendering)。
