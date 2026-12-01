# 表单校验

本指南覆盖必填、内置格式规则、自定义校验函数以及手动触发校验的常见场景。校验由 `@formvk/validator` 内核执行，`FormItem` 负责把错误信息渲染到字段下方。

## 配方一：必填

在 Schema 上声明 `required: true`，`FormItem` 会自动展示必填星号并在提交时拦截：

```tsx
const schema = createSchema({
  username: f.Input({ title: '用户名', required: true }),
})
```

## 配方二：内置格式与 JSON Schema 规则

常用的声明式规则直接写在 Schema 上：

| Schema 字段 | 说明 |
| --- | --- |
| `maxLength` / `minLength` | 字符串长度上下限 |
| `minimum` / `maximum` | 数字范围上下限 |
| `pattern` | 正则表达式（字符串） |
| `enum` / `const` | 枚举值 / 常量值 |
| `maxItems` / `minItems` / `uniqueItems` | 数组数量与唯一性 |
| `format` | 内置格式，见下表 |

内置 `format` 取值：

```
'url' | 'email' | 'ipv4' | 'ipv6' | 'number' | 'integer'
| 'idcard' | 'qq' | 'phone' | 'money' | 'zh' | 'date' | 'zip'
```

```tsx
const schema = createSchema({
  email: f.Input({ title: '邮箱', format: 'email' }),
  age: f.InputNumber({ title: '年龄', minimum: 18, maximum: 99 }),
  website: f.Input({ title: '网站', pattern: '^https?://.+' }),
})
```

## 配方三：自定义校验函数

需要跨字段或复杂逻辑时，使用 `validator`。函数签名为 `(value, rule, ctx) => string | boolean | ...`：

- 返回字符串表示错误信息；
- 返回 `false` 表示校验失败（使用默认文案）；
- 不返回 / 返回 `true` 表示通过；
- `ctx.form.values` 可以读取整个表单的值，适合确认密码这类跨字段校验。

```tsx
const schema = createSchema({
  password: f.Password({ title: '密码', required: true }),
  confirm: f.Password({
    title: '确认密码',
    required: true,
    validator(value, _rule, ctx) {
      if (value !== ctx.form.values.password) return '两次输入的密码不一致'
    },
  }),
})
```

`validator` 也支持异步函数（返回 Promise），例如远程校验用户名是否占用。

## 配方四：非阻塞校验（warning）

`validator` 返回 `{ type: 'warning', message }` 时只写入告警反馈：`FormItem` 展示 warning 状态，但不会阻塞提交，适合「建议修改但允许继续」的场景：

```tsx
const schema = createSchema({
  age: f.InputNumber({
    title: '年龄',
    validator: value =>
      value != null && value < 18 ? { type: 'warning', message: '未成年需要监护人确认' } : undefined,
  }),
})
```

| 返回值 | 反馈类型 | 是否阻塞提交 |
| --- | --- | --- |
| `string` | error | 是 |
| `false` | error | 是 |
| `{ type: 'warning', message }` | warning | 否 |
| `{ type: 'success', message }` | success | 否 |

<demo react="../../demos/validation-warning.tsx" title="非阻塞 warning 与 onBlur 异步校验" description="年龄低于 18 只展示告警仍可提交；用户名在失焦后模拟远程查重" />

## 配方五：控制校验触发时机

通过规则中的 `triggerType` 控制触发时机，取值为 `'onInput'`、`'onBlur'`、`'onFocus'`：

```tsx
const schema = createSchema({
  username: f.Input({
    title: '用户名',
    validator: {
      triggerType: 'onBlur',
      validator(value) {
        if (!value) return '用户名不能为空'
      },
    },
  }),
})
```

校验顺序可通过 `createForm({ validateFirst: true })` 改为「第一条规则失败即停止后续校验」。校验函数没有内置防抖参数，异步查重建议放在 `onBlur` 触发，并在函数内部自行控制请求频率。

## 配方六：提交时校验与失败处理

`form.submit()` 会先执行全量校验：

- 校验通过后才调用成功回调；
- 校验失败时 Promise reject，错误反馈写入对应字段并由 `FormItem` 展示。

在组件层有两种接入方式：

```tsx
// 1. Form 容器回调
<Form
  form={form}
  onAutoSubmit={values => console.log('提交成功', values)}
  onAutoSubmitFailed={feedbacks => console.warn('校验失败', feedbacks)}
/>

// 2. Submit 按钮回调
<Submit
  onSubmit={values => save(values)}
  onSubmitSuccess={() => message.success('保存成功')}
  onSubmitFailed={feedbacks => message.error(`存在 ${feedbacks.length} 个错误`)}
/>
```

## 配方七：手动触发与重置后校验

```tsx
// 手动校验全表或指定路径
await form.validate()
await form.validate('address.*')

// 重置后立即重新校验（筛选表单常用）
<Reset validate>重置</Reset>

// 仅清空值、不恢复初始值
<Reset forceClear>清空</Reset>
```

## 配方八：表单级校验文案

`createForm` 支持 `validateMessages`，按规则 key 覆盖当前语言的默认文案，未命中的 key 自动回退到全局 locale：

```tsx
const form = createForm({
  validateMessages: {
    required: '请填写{{title}}',
    email: '请输入有效的邮箱地址',
    maxLength: '{{title}}最多输入 {{maxLength}} 个字符',
    minimum: '不能小于 {{minimum}}',
    maxItems: '最多选择 {{maxItems}} 项',
  },
})
```

- 优先级：规则自身的 `message` > `validateMessages` > 全局 locale。
- 上下文内置 `title`（字段标题）与 `value`，因此可以直接在文案中用插值引用字段标题。
- 插值从规则对象取值：既包括 `maxLength`、`minimum`、`maxItems` 等内置规则字段，也包括你在规则上声明的任意额外字段。这等价于 antd 的 `messageVariables`，无需额外的弹窗级配置：

```tsx
username: f.Input({
  title: '用户名',
  validator: [
    {
      required: true,
      message: '{{label}}不能为空',
      label: '登录账号',
    },
  ],
})
```

- 规则上声明的 `title` 会覆盖校验上下文里的字段标题，可用于单条规则使用不同的标题文案。

## 注意事项

- Schema 的 `pattern` 字段表示交互模式，**不是**正则；正则校验请使用 `pattern` 规则字段配合字符串写法。
- 数组字段的错误会冒泡到数组容器，`ArrayTabs` 等组件会在标签上展示错误数量。
- 上传组件在文件处于 `error` 状态时会自动写入 `UploadError` 反馈，无需重复实现。
