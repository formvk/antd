# Form

表单容器，内部集成 `FormProvider`、`FormLayout` 与阅读态占位符上下文，并接管原生提交事件。传入 `form` 时创建独立的表单上下文；未传入时自动从父级获取表单实例。

<demo react="../demos/form-playground.tsx" title="全量配置演练场" description="切换布局、尺寸、变体、交互模式、必填标记、label 对齐与反馈布局，实时作用于下方全部表单组件" />

<demo react="../demos/form-basic.tsx" title="基本使用 / onAutoSubmit / onAutoSubmitFailed" description="提交成功与校验失败分别触发对应回调" />

<demo react="../demos/form-component.tsx" title="component / previewTextPlaceholder" description="component 替换渲染容器，previewTextPlaceholder 控制阅读态空值" />

## 何时使用

- 作为任何 Schema 驱动表单的根节点，承载 `createForm()` 创建的表单实例。
- 需要统一配置表单布局、阅读态空值占位符或提交 / 校验失败回调时。
- 需要把表单渲染到非 `<form>` 容器（如自定义组件、弹窗内容）时，使用 `component` 替换容器。

## 表单实例方法

`Form` 只负责上下文与布局，数据读写、校验、提交与状态切换都通过 `createForm()` 创建的表单实例完成。子组件内可以用 `useForm()` 读取当前实例。

| 方法 / 属性 | 说明 |
| --- | --- |
| `setValues(values, strategy?)` | 批量写入字段值 |
| `setValuesIn(pattern, value)` | 写入指定路径的值，如 `profile.contact.email` |
| `values` / `getValuesIn(pattern)` | 读取全部值 / 指定路径的值 |
| `validate(pattern?)` | 校验全表或指定路径，失败时 reject 反馈数组 |
| `submit(onSubmit?)` | 先校验，通过后执行提交回调 |
| `reset(pattern?, options?)` | 恢复初始值；`forceClear` 可改为清空 |
| `setFieldState(pattern, setter)` | 修改字段状态，如 `title`、`required`、`componentProps` |
| `query(pattern)` | 按路径查询字段，支持 `*` 通配 |
| `setPattern(pattern)` | 切换表单交互模式：`editable` / `readOnly` / `disabled` / `readPretty` |
| `setSubmitting` / `setLoading` / `setValidating` | 切换表单级加载与校验状态 |
| `values` / `initialValues` | 当前值与初始值 |

<demo react="../demos/form-methods.tsx" title="表单方法调用" description="通过外部按钮调用 setValues / getValues / validate / reset / setFieldState，结果实时输出" />

## 提交与重置

- 原生提交：`Form` 拦截容器 `onSubmit`，转为 `form.submit(onAutoSubmit)`，校验失败时进入 `onAutoSubmitFailed`。
- 按钮提交：使用 [Submit](/components/submit)，未传 `onSubmit` 时走原生 submit，传入后手动调用 `form.submit`。
- 外部提交：弹窗、工具栏等表单外部的按钮直接调用 `form.submit()`。
- 重置：使用 [Reset](/components/reset) 或 `form.reset()`，需要重置后校验时传 `validate` 选项。

<demo react="../demos/form-validate-only.tsx" title="仅校验 / 提交按钮可用性" description="表单值变化时只执行校验，根据结果控制提交按钮的 disabled" />

## 表单布局

`Form` 的布局属性直接下发给内部 `FormLayout`，支持 `horizontal` / `vertical` / `inline` 三种布局；窄屏下可通过 `FormLayout` 的 `breakpoints` 数组属性做响应式切换。

<demo react="../demos/form-layout-basic.tsx" title="layout：horizontal / vertical / inline" description="切换布局方向查看 label 与控件的排列变化" />

单个字段通过 Schema 的 `decoratorProps.layout` 覆盖全局布局，即可在同一张表单里混用多种布局：

<demo react="../demos/form-mixed-layout.tsx" title="单字段覆盖 layout" description="Form 保持 horizontal，个别字段切换为 vertical / inline" />

label 宽度、对齐与换行（对应 antd 的 `labelWrap` / `labelCol` / `wrapperCol` 等）写在不同层级：

<demo react="../demos/form-layout-width.tsx" title="labelWrap / labelWidth / labelAlign / colon" description="长 label 换行、固定宽度、左右对齐与冒号控制" />

<demo react="../demos/form-layout-col.tsx" title="labelCol / wrapperCol" description="类 antd 栅格：label 占 4 列，控件占 8 列" />

## 尺寸、禁用与变体

`size` 通过 `Form` 下发，内部使用 `ConfigProvider` 的 `componentSize` 同步给表单内所有 antd 控件；禁用与阅读态既可以整体切换表单实例，也可以按字段声明：

<demo react="../demos/form-size-pattern.tsx" title="size / editable / disabled / readPretty" description="切换表单尺寸，并通过 form.setPattern 整体切换交互模式" />

```tsx
form.setPattern('disabled')
form.setPattern('readPretty')

// 单个字段：Schema 上声明
f.Input({ title: '姓名', disabled: true })
f.Input({ title: '姓名', readPretty: true })
```

禁用整个表单（对应 antd 的 `Form disabled`）时，`setPattern('disabled')` 会递归作用到所有字段与控件：

<demo react="../demos/form-disabled.tsx" title="表单禁用" description="切换 Checkbox 统一启用 / 禁用输入、选择、日期、开关、多选与单选" />

`variant` 通过 `Form` / `FormLayout` 的 `variant` 属性下发，内部使用 `ConfigProvider` 的 `variant` 同步给表单内所有 antd 控件，可选 `outlined` / `filled` / `borderless` / `underlined`：

<demo react="../demos/form-variant.tsx" title="表单变体" description="outlined / filled / borderless / underlined 四种控件形态批量切换" />

## 必选样式

`requiredMark` 支持 antd 的全部形态：`true`（默认，必填字段显示星号）、`false`（隐藏星号）、`'optional'`（必填字段保留星号，可选字段追加可选文案）以及自定义渲染函数。函数接收 label 与 required 状态，返回值作为 label 内容：

```tsx
const customRequiredMark: RequiredMark = (label, { required }) => (
  <>
    <Tag color={required ? 'error' : 'warning'}>{required ? 'Required' : 'optional'}</Tag>
    {label}
  </>
)

<SchemaForm schema={schema} form={form} requiredMark={customRequiredMark} />
```

<demo react="../demos/form-required-mark.tsx" title="必选样式" description="默认必填星号、可选标记、隐藏标记与自定义 Tag 四种形态" />

## 字段监听

antd 的 `Form.useWatch` 对应「在 `observer` 组件中读取字段值」：读取 `form.getValuesIn(path)` 或 `form.values` 会自动建立响应式依赖，值变化时只重渲染读取过的部分：

<demo react="../demos/form-watch.tsx" title="字段监听" description="observer 中读取姓名，年龄变化不会触发该面板更新" />

需要把表单数据存放到上层组件（如 Redux / 全局状态）时，使用 `onFormValuesChange` effect 同步：

<demo react="../demos/form-global-state.tsx" title="表单数据存储于上层组件" description="通过 useFormEffects + onFormValuesChange 把值同步到外部 state" />

## 校验

校验的完整配方见[表单校验](/guide/how-to/validation)，这里覆盖 antd Form 页面中的主要校验场景。

### 非阻塞校验

<demo react="../demos/validation-warning.tsx" title="非阻塞 warning 与 onBlur 异步校验" description="年龄低于 18 只展示告警仍可提交；用户名在失焦后模拟远程查重" />

### 校验时机

规则中的 `triggerType` 控制触发时机：`onInput`（默认）、`onBlur`、`onFocus`：

<demo react="../demos/form-validate-trigger.tsx" title="校验时机" description="同一规则分别按失焦与输入触发" />

> antd 的 `validateDebounce` 没有内置参数。异步查重建议放在 `onBlur` 触发，并在校验函数内部自行防抖。

### 动态校验规则

通过 `form.setFieldState` 修改字段的 `required` / `validator` 等状态，即可动态调整规则：

<demo react="../demos/form-dynamic-rule.tsx" title="动态校验规则" description="勾选后昵称变为必填，并立即重新校验" />

### 校验与更新依赖

跨字段校验用 `validator` 的 `ctx.form.values` 读取整表值；需要在依赖字段变化时重新校验时，在 `reactions` 中调用 `field.validate()`：

<demo react="../demos/form-dependencies.tsx" title="校验与更新依赖" description="修改密码后自动重新校验确认密码，对应 antd 的 dependencies" />

### 校验其他组件

选择器、单选 / 多选组、开关、日期与上传等组件同样可以声明规则：

<demo react="../demos/form-validate-other.tsx" title="校验其他组件" description="Select / RadioGroup / Segmented / CheckboxGroup / Switch / DatePicker / Upload 的必填校验" />

### 校验文案

`createForm({ validateMessages })` 可以按规则 key 覆盖当前语言的默认文案，未命中的 key 自动回退到全局 locale；规则自身的 `message` 优先级最高。文案支持双花括号插值，花括号内写规则字段名（如 maxLength、minimum）：

<demo react="../demos/form-validate-messages.tsx" title="校验文案" description="表单级 validateMessages 覆盖必填 / 邮箱 / 长度 / 数值范围 / 数组数量文案" />

### 滑动到错误字段

`Form` 支持 `scrollToFirstError`，提交校验失败后会按错误提示找到第一个错误字段并滚动到可视区域。默认使用 `block: 'center'` + `behavior: 'smooth'`，也可以传入 `scrollIntoView` 配置覆盖，或用 `focus: true` 在滚动后聚焦控件：

<demo react="../demos/form-scroll-to-error.tsx" title="滑动到错误字段" description="提交失败后滚动到第一个错误字段，也可以主动滚动到指定字段" />

自定义字段组件可以渲染 `FormItem.Help` 输出标准错误提示，`Form` 会通过 `data-formvk-help` 标记找到它，并默认滚动其父节点。

### 静态反馈状态

需要手动展示 error / warning / success / pending 时，使用 `FormItem` 的 `decoratorProps.feedbackStatus` / `feedbackText` / `feedbackIcon`：

<demo react="../demos/form-item-feedback-status.tsx" title="字段反馈状态" description="error / warning / success / pending 四种反馈状态" />

## 嵌套字段与字段路径

对象嵌套使用 `f.Object`，数组使用数组组件；读写与校验通过 `.` 分隔的字段路径定位，支持 `*` 通配：

<demo react="../demos/form-nested.tsx" title="嵌套对象、数组与路径操作" description="通过 setValuesIn / getValuesIn / validate('skills.*') 操作深层字段" />

- antd 中通过字段前缀 HOC 统一加前缀的场景，在本包中直接用 `f.Object` 嵌套表达（`f.Object({ name: ... })` 即 `name.xxx` 路径）。
- 数组路径从 `0` 开始，如 `skills.0`、`skills.1`；通配校验用 `skills.*`。
- 数组内的对象字段同样支持完整路径，如 `users.0.name`。

一个 `FormItem` 中组合多个控件（如地址、生日）时，也可以用 `f.Object` 分组：

<demo react="../demos/form-complex-control.tsx" title="复杂一点的控件" description="地址、生日等复合字段用 f.Object 分组，路径自动拼接" />

## 动态增减字段

antd 的 `Form.List` 在本包中对应数组组件，增删、复制、上下移动与拖拽排序由 `ArrayBase` 统一提供：

<demo react="../demos/array-items.tsx" title="ArrayItems：动态增减" description="数组项的添加与删除，每项是一个对象" />

<demo react="../demos/array-cards.tsx" title="ArrayCards：卡片式动态增减" description="每个数组项渲染为独立卡片" />

<demo react="../demos/array-tabs.tsx" title="ArrayTabs：标签页式动态增减" description="数组项切换为 Tabs，校验错误会展示在标签上" />

<demo react="../demos/array-table.tsx" title="ArrayTable：表格式动态增减" description="表格内的增删与上下移动" />

<demo react="../demos/array-base.tsx" title="SortHandle：拖拽排序与操作回调" description="排序手柄、复制、上移、下移以及 onAdd / onRemove 等回调" />

嵌套数组（项目里再包含成员数组）同样可以组合：

<demo react="../demos/form-dynamic-complex.tsx" title="复杂的动态增减表单项" description="ArrayCards 内嵌 ArrayItems，两级动态增减" />

## 自定义表单控件

遵循 `value` / `onChange` 约定的 React 控件可以直接作为字段组件使用，字段值变更会自动写回；只有需要把字段状态映射成其他 props（如 `checked`、`options`）或转换值格式时，才需要用 `connect` + `mapProps` 做桥接。

<demo react="../demos/form-custom-control.tsx" title="自定义表单控件" description="价格 + 币种的复合控件，按 value / onChange 约定直接接入" />

表单存储格式与控件需要的格式不一致时（例如存时间戳、控件用 Dayjs），在 `mapProps` 中做双向转换，等价于 antd 的 `getValueProps` + `normalize`：

<demo react="../demos/form-get-value-props.tsx" title="getValueProps + normalize" description="表单存时间戳，DatePicker 内显示 Dayjs，提交后仍是数字" />

更多自定义控件与自定义装饰器的写法见[接入自定义组件](/guide/how-to/custom-component)。

## 多表单与弹窗

antd 的 `Form.Provider` 与 `onFormFinish` 由「多个独立的 `createForm` 实例 + 显式回调」替代；弹窗表单推荐直接使用 [PopupForm](/containers/popup)：

<demo react="../demos/form-context.tsx" title="多表单联动" description="弹窗表单提交后把数据回写到页面上的成员列表" />

<demo react="../demos/popup-form.tsx" title="弹出层中的新建表单" description="Modal / Drawer 表单，提交与关闭交给 PopupModel 管理" />

## 业务场景示例

<demo react="../demos/form-login.tsx" title="登录框" description="账号密码、记住我与提交按钮" />

<demo react="../demos/form-inline-login.tsx" title="内联登录栏" description="inline 布局的登录栏，适合放在页头" />

<demo react="../demos/form-register.tsx" title="注册新用户" description="跨字段确认密码、级联选择、验证码、协议勾选等完整注册表单" />

<demo react="../demos/form-advanced-search.tsx" title="高级搜索" description="FormGrid 多列布局，支持展开 / 收起与重置" />

<demo react="../demos/form-time-controls.tsx" title="时间类控件" description="DatePicker / DatePicker[showTime] / MonthPicker / RangePicker / TimePicker" />

## antd Form 能力对照

本包基于 Schema 与表单实例工作，不渲染 antd `Form` 实例。Form / FormItem / FormLayout 的逐项对照（含未支持能力与替代方案）见[与 antd Form 的能力对照](/guide/explanation/antd-form-diff)，下表只列常见能力对应关系：

| antd Form | 本包 |
| --- | --- |
| `Form.useForm` | `createForm()` / `useForm()` |
| `initialValues` | `createForm({ values })` 或 `form.setValues()` |
| `setFieldsValue` / `getFieldsValue` | `form.setValues()` / `form.values`，按路径版本为 `*In` |
| `resetFields` | `form.reset()` / [Reset](/components/reset) |
| `validateFields({ validateOnly: true })` | `form.validate()`，只写反馈不提交；见「仅校验」示例 |
| `onFinish` / `onFinishFailed` | `onAutoSubmit` / `onAutoSubmitFailed`、`Submit` 的提交回调 |
| `rules` | Schema 的 `required` / `format` / `validator`，见[表单校验](/guide/how-to/validation) |
| `validateTrigger` | 校验规则的 `triggerType`（`onInput` / `onBlur` / `onFocus`） |
| `validateFirst` | 表单级 `createForm({ validateFirst: true })` |
| `validateDebounce` | 未内置；异步校验建议放在 `onBlur` 并自行防抖 |
| `warningOnly` | `validator` 返回 `{ type: 'warning', message }`，不阻塞提交 |
| `dependencies` / `shouldUpdate` | Schema 的 `reactions`，见[字段联动](/guide/how-to/linkage) |
| `Form.useWatch` | 在 `observer` 中读取 `form.getValuesIn()` / `form.values` |
| `Form.Item noStyle` / 复合控件 | 用 `f.Object` 分组，或封装为自定义组件 |
| `Form.List` | [ArrayItems](/components/array-items) 等数组组件，见[数组字段操作](/guide/how-to/array) |
| `Form.ErrorList` | 数组项错误自动冒泡到 `FormItem` / `ArrayTabs` |
| `Form.Provider` 多表单 | 多个独立 `createForm()` 实例 + 显式回调；弹窗用 [PopupForm](/containers/popup) |
| `getValueProps` / `normalize` / `getValueFromEvent` / `valuePropName` | 桥接组件的 `connect` + `mapProps`，见[接入自定义组件](/guide/how-to/custom-component) |
| `Form.Item layout` | `decoratorProps.layout` |
| `Form.Item validateStatus` / `help` | `decoratorProps.feedbackStatus` / `feedbackText` |
| `Form.Item hasFeedback` | `decoratorProps.feedbackIcon` |
| `Form.Item tooltip` / `extra` | `decoratorProps.tooltip` / `extra`，tooltip 图标用 `tooltipIcon` |
| `variant` | `Form` / `FormLayout` 的 `variant` 属性，内部经 `ConfigProvider` 下发给所有控件；也可在字段 `componentProps.variant` 单独覆盖 |
| `disabled`（表单级） | `form.setPattern('disabled')` |
| `requiredMark` | `Form` / `FormLayout` 的 `requiredMark`，支持 `boolean` / `'optional'` / 自定义渲染函数 |
| `fields` / `onFieldsChange` | `onFormValuesChange` effect + 外部 state，见「表单数据存储于上层组件」 |
| `scrollToFirstError` | `Form` 内置，支持 `boolean` 或 `scrollIntoView` 配置（含 `focus`），提交失败后自动滚动到第一个错误字段 |
| `validateMessages` | `createForm({ validateMessages })`，按规则 key 覆盖全局文案，支持字段标题与规则字段插值；`messageVariables` 等价于在规则上直接声明变量字段 |
| `classNames` / `styles` 语义化样式 | `Form` / `FormLayout` 支持 `root` / `label` / `content` / `help` / `helpItem` / `extra`，字段级同名配置可覆盖，见 [FormLayout 语义化样式](/components/form-layout#语义化样式) |
| `labelAlign` | `left` / `right` / `start` / `end`，`start` / `end` 跟随 LTR / RTL 方向；`layout='vertical'` 时 label 在控件上方，按左对齐展示 |
| `labelCol` / `wrapperCol` | `number \| ColProps`，数字等价于 `span`，对象支持 `offset` / `flex` / `order` 与响应式断点 |

> `preserve`、`clearOnDestroy` 等字段 / 实例生命周期选项没有对应配置：数组项删除后值随之移除，弹窗表单建议交给 `PopupForm` 管理实例。

## 属性

antd 参考：[Form](https://ant.design/components/form-cn#api)。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `form` | `Form` | — | 由 `createForm` 创建的表单实例；不传时从父级上下文获取 |
| `component` | `ElementType` | `'form'` | 根节点渲染容器，直接渲染为 `<form>`，不再额外包裹 `div` |
| `onAutoSubmit` | `(values) => any` | — | 表单提交且校验通过后的回调 |
| `onAutoSubmitFailed` | `(feedbacks) => void` | — | 提交校验失败后的回调 |
| `previewTextPlaceholder` | `ReactNode` | `'N/A'` | 阅读态空值占位符，通过 `Placeholder` 上下文下发 |
| 其他 | `IFormLayoutProps` | — | 透传给内部 `FormLayout`，见 [FormLayout](/components/form-layout) |

## 注意事项

- 既没有传入 `form`、也不存在父级表单上下文时，会抛出 `must pass form instance by createForm` 错误。
- 默认根节点就是 `<form>`，`className` / `style` 直接作用在它上面，与 antd Form 的 DOM 结构一致。
- 容器的原生 `onSubmit` 会被自动拦截（`preventDefault`），转而调用 `form.submit(onAutoSubmit)`，校验失败时进入 `onAutoSubmitFailed`。
- [Submit](/components/submit) 在未传入 `onSubmit` 时以原生 submit 按钮工作，同样会触发这里的提交逻辑。
- `Form` 的 `size`、`layout`、`colon` 等布局属性只影响 `FormItem` 的渲染，不改变字段值。
- 数组元组（`items` 为数组）与 `itemSchemaMode` 的用法见 [ArrayBase](/components/array-base) 的「items 为数组（元组）」章节。
