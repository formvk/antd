# Mentions

提及组件，基于 antd `Mentions` 封装。Schema 的 `enum` 会通过 `dataSource` 自动映射为 `options`，阅读态自动切换为 `TextInput`。

<demo react="../demos/mentions.tsx" title="默认触发符与自定义触发符" description="通过 prefix 切换触发符，含 readPretty 阅读态" />

## 何时使用

- 在评论、备注等输入场景中，通过 `@` 或其他触发符选择成员、标签。
- 需要自由输入文本并同时支持结构化提及选项。

## 属性

继承 antd [`MentionsProps`](https://ant.design/components/mentions-cn#api)，未列出的属性与 antd `Mentions` 一致并原样透传。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `options` | `{ label, value }[]` | 提及选项 |
| `dataSource` | `{ label, value }[]` | 本包映射属性，等价于 `options`；Schema 的 `enum` 会自动注入到这里 |
| `prefix` | `string \| string[]` | 触发字符，默认 `@` |
| `rows` | `number` | 文本域行数 |

## 阅读态

`readPretty` 模式下自动切换为 `TextInput`，直接展示字段值；值为空时展示 `previewTextPlaceholder`。
