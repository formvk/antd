# Input.OTP

验证码输入框，基于 antd `Input.OTP` 封装，字段值为字符串。阅读态自动切换为 `TextInput`。

<demo react="../demos/otp.tsx" title="基础用法与掩码" description="含 readPretty 阅读态" />

## 何时使用

- 输入短信验证码、邮箱验证码等一次性密码。
- 需要固定长度、逐格输入的验证码场景。

## 属性

继承 antd [`OTPProps`](https://ant.design/components/input-cn#inputotp)，未列出的属性与 antd `Input.OTP` 一致并原样透传。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `value` | `string` | 字段值，由内核注入 |
| `length` | `number` | 验证码位数，默认 6 |
| `mask` | `boolean` | 是否以掩码展示输入内容 |
| `disabled` | `boolean` | 禁用 |

## 阅读态

`readPretty` 模式下自动切换为 `TextInput`，直接展示验证码内容；值为空时展示 `previewTextPlaceholder`。
