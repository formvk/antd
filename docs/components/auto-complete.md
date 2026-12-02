# AutoComplete

自动完成组件，基于 antd `AutoComplete` 封装。Schema 的 `enum` 会通过 `dataSource` 自动映射为 `options`，阅读态自动切换为 `TextInput`。

<demo react="../demos/auto-complete.tsx" title="基础用法与自定义过滤" description="选项通过 enum 声明，含 readPretty 阅读态" />

## 何时使用

- 输入时从候选列表中快速补全内容，且允许输入列表之外的值。
- 与 [Select](/components/select) 的区别：`AutoComplete` 不限制输入值，适合搜索框、邮箱、标签等自由输入场景。

## 属性

继承 antd [`AutoCompleteProps`](https://ant.design/components/auto-complete-cn#api)，未列出的属性与 antd `AutoComplete` 一致并原样透传。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `options` | `{ label, value }[]` | 候选选项 |
| `dataSource` | `{ label, value }[]` | 本包映射属性，等价于 `options`；Schema 的 `enum` 会自动注入到这里 |
| `filterOption` | `(inputValue, option) => boolean` | 自定义过滤逻辑 |
| `allowClear` | `boolean` | 是否展示清除按钮 |

## 阅读态

`readPretty` 模式下自动切换为 `TextInput`，直接展示字段值；值为空时展示 `previewTextPlaceholder`。
