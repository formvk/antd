# 与 antd Form 的能力对照

本页以 antd `6.7.2` 的 `Form` / `Form.Item` 实现为基准，逐项对照 `@formvk/antd` 的 `Form`、`FormItem` 与 `FormLayout`。

antd 没有独立的 `FormLayout` 组件，其布局能力由 `Form` 的 props 和 `Form.Item` 的 `labelCol` / `wrapperCol` 提供，因此 FormLayout 部分对照的是 antd `Form` 的布局属性。

结论列的含义：

- **支持**：能力对等，仅使用方式不同；
- **部分支持**：具备该能力，但类型、入口或行为存在差异；
- **未支持**：当前没有对应实现；
- **额外能力**：antd 没有，当前组件库扩展提供。

## 实现模型

| 维度 | antd | 当前组件库 |
| --- | --- | --- |
| 表单实例 | `Form.useForm()` + rc-field-form | `createForm()` / `useForm()`（Formvk core） |
| 字段注册 | `Form.Item` 渲染 `Field`，通过 render props 拿到 control 与 meta | Schema 字段由 `SchemaField` 创建，`FormItem` 通过 `connect` + `mapProps` 读取字段状态 |
| 状态订阅 | rc-field-form store，字段变化触发 Form.Item 重渲染 | Formvk 响应式字段状态，`observer` 精确订阅 |
| 布局下发 | `FormContext` + Row/Col 栅格 | `Form` 内置 `FormLayout`，通过 deep / shallow context 下发属性 |
| 根节点结构 | `form.ant-form` 直接作为根元素 | `Form` 默认用 `FormLayout` 直接渲染 `form.ant-form`，无额外包裹层 |
| 校验反馈 | `meta.errors` / `meta.warnings` → `ErrorList` | 字段 `selfErrors` / `selfWarnings` / `selfSuccesses` → `Help` |

## Form

### 布局与外观

| 能力 | antd Form | 当前组件库 | 结论 |
| --- | --- | --- | --- |
| `layout` | `horizontal` / `inline` / `vertical` | 同名属性，另支持数组 + `breakpoints` 响应式切换 | 支持（扩展响应式） |
| `labelAlign` | `start` / `end` / `left` / `right` | 同，`start` / `end` 跟随 LTR / RTL | 支持 |
| `labelWrap` | 支持 | 支持 | 支持 |
| `labelCol` / `wrapperCol` | `ColProps`：`span` / `offset` / `push` / `pull` / `flex` / 响应式对象 | `number \| ColProps`；数字等价于 `span`，另支持数组 + `breakpoints` | 支持（扩展容器断点） |
| `colon` | 支持；vertical 布局不渲染冒号 | 支持；所有布局都会渲染冒号 | 部分支持（vertical 行为不同） |
| `requiredMark` | `boolean` / `'optional'` / 渲染函数 | 同 | 支持 |
| `size` | 通过 SizeContext 下发全部控件 | 通过 `ConfigProvider` 的 `componentSize` 下发 | 支持 |
| `variant` | `outlined` / `filled` / `borderless` / `underlined` | 同，通过 `ConfigProvider` 下发 | 支持 |
| `disabled` | Form 级 DisabledContext，作用到子树内所有 antd 组件 | 无 Form 级 `disabled` 属性；用 `form.setPattern('disabled')` 禁用所有字段 | 部分支持（入口与作用范围不同） |
| `prefixCls` | 支持 | 支持 | 支持 |
| `className` / `style` | 作用在 `form` 根元素 | 作用在 `form` 根元素 | 支持 |
| `rootClassName` | 支持 | 无 | 未支持 |
| `classNames` / `styles` 语义化样式 | v6 支持（root / label / content / help / helpItem / extra） | 同，`root` 作用于 form 根节点，其余下发给字段 | 支持 |
| `component` | rc-field-form 支持替换渲染容器 | 支持，默认 `'form'` | 支持 |

### 数据与实例

| 能力 | antd Form | 当前组件库 | 结论 |
| --- | --- | --- | --- |
| `form` | `FormInstance` | `createForm()` 创建的 Formvk 实例 | 支持（实现不同） |
| `initialValues` | 表单级初始值 | `createForm({ values })`，或字段级 `initialValue` | 支持（入口不同） |
| `onValuesChange` | 值变化回调 | `useFormEffects(onFormValuesChange)` | 支持（入口不同） |
| `onFieldsChange` | 字段值与 meta 变化的集合回调 | 无直接对应；值变化用 `onFormValuesChange`，外部状态自行维护 | 未支持 |
| `fields` | 受控字段数组 | 无；通过 effects + 外部 state 模拟 | 未支持 |
| `validateMessages` | Form 属性 | `createForm({ validateMessages })` | 支持（入口不同） |
| `validateTrigger` | 表单级默认校验触发时机 | 校验规则上的 `triggerType` | 部分支持 |
| `preserve` | 字段卸载后保留值 | 无；字段卸载 / 数组项删除后值随之移除 | 未支持 |
| `clearOnDestroy` | 销毁时清空 | 无 | 未支持 |
| `name` | 表单名，参与字段 `id` 生成与 `Form.Provider` 命名 | 无 | 未支持 |
| `feedbackIcons` | v6 表单级反馈图标生成函数，配合 `hasFeedback` 使用 | 无；仅字段级 `feedbackIcon` | 未支持 |
| `tooltip` | v6 表单级默认 Tooltip 配置 | 无；`tooltip` 仅在字段级声明 | 未支持 |
| children 渲染函数 | `(values, form) => ReactNode` | 无；用 `SchemaField` + `FormConsumer` | 未支持（有替代） |

### 提交、校验与静态 API

| 能力 | antd Form | 当前组件库 | 结论 |
| --- | --- | --- | --- |
| 原生 submit 拦截 | 支持 | 支持，转为 `form.submit(onAutoSubmit)` | 支持 |
| `onFinish` / `onFinishFailed` | 提交成功 / 校验失败回调 | `onAutoSubmit` / `onAutoSubmitFailed` | 支持（命名不同） |
| `scrollToFirstError` | 通过 `form.scrollToField` + scroll-into-view-if-needed | DOM 查找 `[data-formvk-help="error"]` 后滚动其父节点 | 部分支持（参数与默认滚动策略不同） |
| `validateFirst` | 表单 / 字段级 | `createForm({ validateFirst })` / 字段 `validateFirst` | 支持 |
| `Form.useForm` / `Form.useFormInstance` | 获取表单实例 | `createForm()` / `useForm()` | 支持（入口不同） |
| `Form.useWatch` | 监听字段值 | 在 `observer` 中读取 `form.values` / `form.getValuesIn()` | 部分支持（无专用 Hook） |
| `Form.List` | 动态增减字段 | `ArrayItems` / `ArrayCards` / `ArrayTabs` / `ArrayTable` 等 | 支持（组件不同） |
| `Form.ErrorList` | 手动渲染错误列表 | 数组组件自动冒泡；自定义字段用 `FormItem.Help` | 部分支持 |
| `Form.Provider` | 多表单联动与 `onFormFinish` | 多个独立 `createForm()` + 显式回调；弹窗使用 `PopupForm` | 未支持 |
| `Form.Item.useStatus` | 读取当前 Form.Item 状态 | 无；可用 `useField()` 读取字段状态 | 未支持 |

## FormItem

### 布局与 label

| 能力 | antd Form.Item | 当前组件库 | 结论 |
| --- | --- | --- | --- |
| `label` | 支持；字符串 label 会设置 `title` | 支持；不设置 `title` | 支持 |
| `colon` | 支持；vertical 不显示；自动去掉字符串 label 末尾的冒号 | 支持；所有布局都显示；不会去重末尾冒号 | 部分支持 |
| `labelAlign` | `start` / `end` / `left` / `right` | 同，`start` / `end` 跟随 LTR / RTL | 支持 |
| `labelWrap` | 支持 | 支持 | 支持 |
| `labelCol` / `wrapperCol` | `ColProps` | `number \| ColProps`，数字等价于 `span` | 支持 |
| `layout` | `horizontal` / `vertical` | `horizontal` / `vertical` / `inline` | 支持（扩展 inline） |
| `style` / `className` | 支持 | 支持 | 支持 |
| `classNames` / `styles` 语义化样式 | 无字段级配置，仅支持表单级语义样式 | 字段级支持，与表单级配置逐部位合并 | 额外能力 |
| `rootClassName` | 支持 | 无 | 未支持 |
| `htmlFor` / `id` / `fieldId` | 自动生成字段 id，label 通过 `htmlFor` 关联控件 | 无 | 未支持 |
| `hidden` | Form.Item 属性 | 通过 Schema 字段 `hidden` 控制是否渲染，FormItem 本身无该属性 | 部分支持 |
| `noStyle` | 支持；可把子字段错误聚合到父 Form.Item | 无；复合字段用 `f.Object` 或自定义装饰器 | 未支持 |
| `tooltip` | 支持 ReactNode 或 TooltipProps 对象，并叠加 v6 表单级默认配置 | 支持 ReactNode；不接受 TooltipProps，无表单级默认配置 | 部分支持 |
| `tooltipLayout` / `tooltipIcon` | 无；`tooltip` 对象内可配置 icon | 支持 `icon` / `text` 两种展示方式与自定义图标 | 额外能力 |
| `extra` | 支持；渲染在 `-extra` 容器并带 `${fieldId}_extra` id | 支持；无 id | 部分支持 |
| `addonBefore` / `addonAfter` | 无 | 支持 | 额外能力 |
| `labelWidth` / `wrapperWidth` / `wrapperAlign` / `wrapperWrap` | 无 | 支持 | 额外能力 |
| `fullness` / `inset` / `bordered` | 无 | 支持 | 额外能力 |
| `size` / `variant`（单项级） | 无；由 Form / ConfigProvider 下发 | `variant` 经 ConfigProvider 覆盖控件；`size` 仅调整表单项自身的行高与间距，不改变控件尺寸 | 额外能力 |
| `gridSpan` | 无 | 支持，用于 FormGrid 跨列 | 额外能力 |
| `labelStyle` / `wrapperStyle` | 无；v6 通过语义化 `styles` 配置 | 支持 | 额外能力 |
| `getPopupContainer` | 无 | 支持，用于 popover 反馈的挂载节点 | 额外能力 |

### 校验与字段能力

| 能力 | antd Form.Item | 当前组件库 | 结论 |
| --- | --- | --- | --- |
| `required` | 控制必填标记 | `asterisk` 控制星号；Schema `required` 会自动映射 | 支持（入口不同） |
| `rules` | 规则数组：`type` / `len` / `min` / `max` / `pattern` / `whitespace` / `transform` / `enum` 等 | Schema 的 `required` / `format` / `validator`，支持规则数组与 warning | 部分支持（API 形态不同） |
| `validateStatus` | `success` / `warning` / `error` / `validating` / `''` | `feedbackStatus`：`success` / `warning` / `error` / `pending` | 部分支持（校验中状态名不同） |
| `help` | 自定义帮助信息 | `feedbackText` | 支持（命名不同） |
| `hasFeedback` | 根据校验状态自动切换反馈图标 | 仅支持手动传入 `feedbackIcon`，不会按状态自动切换 | 部分支持 |
| `validateTrigger` | 字段级触发时机 | 规则上的 `triggerType`（`onInput` / `onFocus` / `onBlur`） | 部分支持 |
| `validateDebounce` | 支持 | 无内置；异步校验建议放在 `onBlur` 并自行防抖 | 未支持 |
| `validateFirst` | 支持 | 字段级与表单级均支持 | 支持 |
| `dependencies` / `shouldUpdate` | 支持 | 用 `reactions` 与 `observer` 实现等价联动 | 未支持（有替代） |
| `getValueProps` / `normalize` / `getValueFromEvent` / `valuePropName` / `trigger` | 支持 | 桥接组件的 `connect` + `mapProps` | 未支持（有替代） |
| children 渲染函数 | 支持 | 无 | 未支持 |
| `initialValue` | 支持 | Schema 字段 `initialValue` | 支持（入口不同） |
| `preserve` | 支持 | 无 | 未支持 |
| `messageVariables` | 支持自定义文案变量 | 无；规则支持 `title` 与文案模板插值 | 未支持 |
| `Form.Item.useStatus` | 支持 | 无；可用 `useField()` 读取 | 未支持 |

### 反馈展示与可访问性

| 能力 | antd Form.Item | 当前组件库 | 结论 |
| --- | --- | --- | --- |
| 多条错误逐条渲染 | 每条错误独立一行，带独立动画 | 多条错误用 `, ` 拼接为一条文本，整体展开 / 收起 | 部分支持 |
| 错误展示防抖 | 支持（避免校验状态抖动） | 无 | 未支持 |
| `aria-describedby` / `aria-invalid` / `aria-required` | 自动注入到子控件 | 无 | 未支持 |
| `feedbackLayout` | 无；帮助信息固定内联 | `loose` / `terse` / `popover` / `none` | 额外能力 |
| `feedbackIcon` | `hasFeedback` 自动生成 | 手动传入 ReactNode | 部分支持 |
| `FormItem.Help` 独立帮助信息 | 无直接等价物（`Form.ErrorList` 需配合 Form.Item） | 支持，可单独渲染并参与 `scrollToFirstError` 定位 | 额外能力 |
| `BaseItem` 纯展示版本 | 无 | 支持，脱离字段连接使用 | 额外能力 |

## FormLayout

antd 没有独立的 FormLayout 组件，下表对照的是 antd `Form` 的布局属性；当前组件库中 `Form` 已内置一层 `FormLayout`。

| 能力 | antd Form | 当前 FormLayout | 结论 |
| --- | --- | --- | --- |
| `layout` | 支持三种布局 | 支持三种布局，另支持数组 + `breakpoints` | 支持（扩展响应式） |
| `labelAlign` | `start` / `end` / `left` / `right` | 同，`start` / `end` 跟随 LTR / RTL | 支持 |
| `labelWrap` | 支持 | 支持 | 支持 |
| `labelCol` / `wrapperCol` | `ColProps` | `number \| ColProps`，另支持 `breakpoints` 数组 | 支持（扩展容器断点） |
| `colon` | 支持 | 支持（vertical 渲染行为不同） | 部分支持 |
| `requiredMark` | 支持 | 支持 | 支持 |
| `size` | 支持 | 支持 | 支持 |
| `variant` | 支持 | 支持 | 支持 |
| `disabled` | Form 级禁用 | 无 | 未支持 |
| `direction` | 通过 ConfigProvider 控制全局方向 | `direction` 同时设置根节点 `dir` 与内部 `ConfigProvider`，未传时继承外层 ConfigProvider | 支持 |
| `component` | Form 支持替换渲染容器 | 支持，默认 `'div'`；`Form` 内部传 `'form'` | 支持 |
| `classNames` / `styles` | v6 支持语义化样式 | 支持，并向下透传给字段 | 支持 |
| `prefixCls` / `className` / `style` | 支持 | 支持 | 支持 |
| `labelWidth` / `wrapperWidth` / `wrapperAlign` / `wrapperWrap` | 无 | 支持 | 额外能力 |
| `feedbackLayout` | 无 | 支持 | 额外能力 |
| `tooltipLayout` / `tooltipIcon` | 无 | 支持 | 额外能力 |
| `bordered` / `inset` / `fullness` | 无 | 支持 | 额外能力 |
| `breakpoints` + 数组属性 | 无（antd 使用 ColProps 响应式对象） | 支持 | 额外能力 |
| `shallow` | 无 | 支持，控制嵌套布局的配置透传范围 | 额外能力 |
| `spaceGap` / `gridColumnGap` / `gridRowGap` | 无 | 支持，供 Space / FormGrid 读取默认间距 | 额外能力 |

## 行为细节差异

以下是能力对等但表现不一致的地方，迁移时容易产生视觉或交互差异：

1. **DOM 与样式作用点**：`Form` 与 antd 一致，直接以 `form.ant-form` 作为根节点，`className` / `style` 落在 form 上。单独使用 `FormLayout` 时默认根节点为 `div`，可通过 `component` 替换。
2. **冒号**：antd 仅在非 vertical 布局显示冒号，并会自动去掉字符串 label 末尾已有的冒号；当前组件库在所有布局下都会渲染 `-colon`，也不会去重。
3. **多错误展示**：antd 的 `ErrorList` 将每条 error / warning 渲染为独立一行并逐条做动画；当前组件库在 `mapProps` 中把多条消息用 `, ` 合并成一个 `feedbackText`，由 `Help` 做整体展开 / 收起。
4. **错误防抖**：antd 对错误 / 警告文案做了防抖，避免校验状态切换时闪动；当前组件库没有防抖，只在收起动画期间保留上一次文本。
5. **空 label 的自动偏移**：antd 在 `label={null}` 且未显式设置 `labelCol` / `wrapperCol` 时，会用表单级 `labelCol.span` 自动给 wrapper 补 `offset`；当前组件库没有这段自动偏移逻辑。
6. **`scrollToFirstError`**：antd 通过 `form.scrollToField` 定位字段 DOM，默认 `scrollMode: 'if-needed'`、`block: 'nearest'`，`focus` 时调用字段实例的 `focus()`；当前组件库通过 `data-formvk-help="error"` 查找错误提示节点并滚动其父节点，默认 `block: 'center'`、`behavior: 'smooth'`，`focus` 时在表单项内查找 `input` / `textarea` / `select` / `[tabindex]`。
7. **校验状态命名**：antd 使用 `validating`，当前组件库使用 `pending`，对应的 CSS 类名也不同。
8. **可访问性**：antd 会自动建立 label 与控件的 `htmlFor` / `id` 关联，并注入 `aria-describedby` / `aria-invalid` / `aria-required`；当前组件库没有这些自动行为，需要手动补充。
9. **嵌套字段错误聚合**：antd 的 `noStyle` 子字段会把错误冒泡到最近的 Form.Item；当前组件库的自动冒泡只发生在数组组件内部（如 `ArrayTabs` 把错误展示到标签上），普通嵌套字段需要用 `f.Object` 或自定义组件自行聚合。

## 当前组件库额外支持的能力

| 组件 | 能力 |
| --- | --- |
| `Form` | `onAutoSubmit` / `onAutoSubmitFailed`、`previewTextPlaceholder`、`scrollToFirstError` 的 `focus` 选项、`SchemaForm` 容器 |
| `FormItem` | `feedbackLayout` 四种反馈布局、`tooltipLayout`、`labelWidth` / `wrapperWidth`、`wrapperAlign` / `wrapperWrap`、`addonBefore` / `addonAfter`、`inset` / `bordered` / `fullness`、单项 `size` / `variant`、`gridSpan`、`getPopupContainer`、字段级 `classNames` / `styles`、`FormItem.Help`、`BaseItem` |
| `FormLayout` | 数组属性 + `breakpoints` 响应式、`shallow` 透传控制、`labelWidth` / `wrapperWidth` / `wrapperAlign` / `wrapperWrap`、`feedbackLayout`、`tooltipLayout` / `tooltipIcon`、`bordered` / `inset` / `fullness`、`direction`、`component`、`spaceGap` / `gridColumnGap` / `gridRowGap` |

## 未支持能力速查

| 未支持能力 | 影响 | 替代方案 |
| --- | --- | --- |
| `Form disabled` | 没有表单级禁用属性 | `form.setPattern('disabled')`；单项用 Schema `disabled` |
| `feedbackIcons` / `hasFeedback` 自动图标 | 无法按校验状态自动切换图标 | 手动传 `feedbackIcon`，或按字段状态自行渲染 |
| 表单级 `tooltip` 默认配置 | 无法统一配置所有字段 tooltip | 在每个字段上声明 `tooltip` / `tooltipIcon` |
| `Form name` / `rootClassName` | 无字段 id 前缀、无根节点类名 | 手动在容器上添加类名；id 自行维护 |
| `preserve` / `clearOnDestroy` | 字段卸载后值不保留、实例销毁不清空 | 无。字段销毁与数组删除即移除值；弹窗表单交给 `PopupForm` 管理实例 |
| `fields` 受控字段 | 无法完全受控渲染字段数据 | effects + 外部 state，见 [表单数据存储于上层组件](/components/form#字段监听) |
| `onFieldsChange` | 无字段 meta 变化的集合回调 | `onFormValuesChange` + 自行读取字段状态 |
| `validateDebounce` | 无内置校验防抖 | 异步校验放到 `onBlur`，在校验函数内自行防抖 |
| `messageVariables` | 不支持自定义文案变量 | 使用规则 `title` 与文案模板插值，或直接拼接 message |
| `noStyle` | 无法使用无样式 Form.Item 聚合子字段错误 | 用 `f.Object` 分组，或封装自定义组件；数组错误由数组组件自动冒泡 |
| `htmlFor` / `id` / ARIA | 无 label 与控件关联、无无障碍属性 | 手动设置控件 id 与 aria 属性 |
| 渲染函数 children / `shouldUpdate` / `dependencies` | 无法通过 Form.Item 渲染函数做联动 | `reactions`、`observer`、`FormConsumer` |
| `getValueProps` / `normalize` / `getValueFromEvent` / `valuePropName` / `trigger` | Form.Item 不提供这些值转换属性 | 桥接组件通过 `connect` + `mapProps` 完成，见 [接入自定义组件](/guide/how-to/custom-component) |
| `Form.Provider` | 无多表单上下文联动 | 多个独立 `createForm()` + 显式回调；弹窗使用 `PopupForm` |
| `Form.ErrorList` | 无手动错误列表组件 | 数组错误自动冒泡；自定义字段用 `FormItem.Help` |
| `Form.useWatch` 专用 Hook | 无专用字段监听 API | 在 `observer` 中读取 `form.values` / `form.getValuesIn()` |
| `Form.Item.useStatus` | 无 Form.Item 状态 Hook | `useField()` 读取字段的 `validateStatus` / `selfErrors` 等状态 |
