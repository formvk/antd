# Input.Search

搜索输入框，基于 antd `Input.Search` 封装，值绑定与原 [Input](/components/input) 一致。阅读态自动切换为 `TextInput`。

<demo react="../demos/search.tsx" title="基础搜索与带按钮" description="含 readPretty 阅读态" />

## 何时使用

- 需要输入关键词并触发搜索动作。
- 相比 `Input`，提供搜索图标或 `enterButton` 搜索按钮。

## 属性

继承 antd [`SearchProps`](https://ant.design/components/input-cn#inputsearch)，未列出的属性与 antd `Input.Search` 一致并原样透传。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `value` | `string` | 字段值，由内核注入 |
| `onSearch` | `(value, event) => void` | 点击搜索或回车时触发，不影响字段值绑定 |
| `enterButton` | `boolean \| ReactNode` | 是否展示搜索按钮或自定义按钮内容 |
| `allowClear` | `boolean` | 是否展示清除按钮 |

## 阅读态

`readPretty` 模式下自动切换为 `TextInput`，直接展示字段值；值为空时展示 `previewTextPlaceholder`。
