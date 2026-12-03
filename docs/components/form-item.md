# FormItem

字段装饰器，负责 label、必填标记、tooltip 与校验反馈的展示，并把表单级布局配置应用到单个字段。通常作为 `createSchemaOptions` 的默认装饰器使用：

```tsx
const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { Input },
  voidComponents: { FormItem },
  defaultDecorator: 'FormItem',
})
```

## 何时使用

- 几乎所有需要 label、校验信息或统一对齐的字段，都应通过默认装饰器包裹 `FormItem`。
- 需要在纯 JSX 中组合自定义字段、又希望复用统一的 label / 反馈布局时，直接使用 `BaseItem`。

## label 与冒号

<demo react="../demos/form-item-label.tsx" title="label / colon" description="默认 label、隐藏冒号与隐藏 label" />

## tooltip

<demo react="../demos/form-item-tooltip.tsx" title="tooltip / tooltipLayout / tooltipIcon" description="问号图标、文本提示与自定义图标" />

## extra

<demo react="../demos/form-item-extra.tsx" title="extra / description" description="控件下方的补充说明，未传 extra 时读取 schema.description" />

## 必填星号

<demo react="../demos/form-item-asterisk.tsx" title="asterisk" description="跟随 required、强制显示与强制隐藏" />

## addonBefore / addonAfter

<demo react="../demos/form-item-addon.tsx" title="addonBefore / addonAfter" description="label 前后插槽" />

## labelAlign

<demo react="../demos/form-item-label-align.tsx" title="labelAlign" description="label 左对齐与右对齐" />

## labelWidth / labelWrap

<demo react="../demos/form-item-label-width.tsx" title="labelWidth / labelWrap" description="固定宽度、自适应宽度与长 label 换行" />

## wrapperAlign

<demo react="../demos/form-item-wrapper-align.tsx" title="wrapperAlign" description="控件区域左对齐与右对齐" />

## wrapperWidth / wrapperWrap

<demo react="../demos/form-item-wrapper-width.tsx" title="wrapperWidth / wrapperWrap" description="控件固定宽度、自适应宽度与多选换行" />

## fullness

<demo react="../demos/form-item-fullness.tsx" title="fullness" description="控件区域撑满整行" />

## bordered

<demo react="../demos/form-item-bordered.tsx" title="bordered" description="显示或隐藏表单项边框" />

## inset 样式覆盖

`inset` 会隐藏表单项两侧留白与内部控件的边框，由 `FormItem` 统一提供外边框、内边距与聚焦态。同样的处理也适用于 `bordered={false}` 和 `feedbackIcon`，聚焦时内部控件会切换为 `FormItem` 的主色边框。

<demo react="../demos/form-item-inset.tsx" title="inset 覆盖的控件与反馈状态" description="Input / TextArea / Password / InputNumber / DatePicker / RangePicker / Cascader / Select，以及错误 / 告警 / 成功 / 校验中状态" />

已适配的控件及对应选择器：

| 控件 | 覆盖的选择器 |
| --- | --- |
| Input / TextArea / Password | `.ant-input`、`.ant-input-affix-wrapper` |
| InputNumber | `.ant-input-number`，并移除 `.ant-input-number-action` 的边框 |
| DatePicker / TimePicker / RangePicker | `.ant-picker` |
| Select / TreeSelect / Cascader / AutoComplete | `.ant-select`（antd v6 的边框在根节点） |

其他控件（Switch、Radio、Checkbox、Upload、Transfer 等）不会被去边框，需要自行覆盖样式。

## 校验反馈

### feedbackStatus

<demo react="../demos/form-item-feedback-status.tsx" title="feedbackStatus / feedbackText" description="error / warning / success / pending 四种反馈状态" />

### feedbackLayout

<demo react="../demos/form-item-feedback-layout.tsx" title="feedbackLayout" description="loose / terse / popover / none 四种反馈信息布局" />

### feedbackIcon

<demo react="../demos/form-item-feedback-icon.tsx" title="feedbackIcon" description="自定义成功与错误反馈图标" />

## gridSpan

<demo react="../demos/form-item-grid-span.tsx" title="gridSpan" description="在 FormGrid 中让表单项占据多列" />

## layout / size

<demo react="../demos/form-item-layout.tsx" title="layout" description="单项覆盖 vertical / inline 布局" />

<demo react="../demos/form-item-size.tsx" title="size" description="单项切换 small / default / large 尺寸" />

## labelCol / wrapperCol

<demo react="../demos/form-item-label-col.tsx" title="labelCol / wrapperCol" description="单项级别的栅格配置" />

## labelStyle / wrapperStyle

<demo react="../demos/form-item-style.tsx" title="labelStyle / wrapperStyle" description="单项级别的标签与控件区域样式" />

## getPopupContainer

<demo react="../demos/form-item-popup-container.tsx" title="getPopupContainer" description="指定 popover 反馈的挂载节点" />

## 语义化样式

`classNames` / `styles` 按语义部位配置，键与 antd Form 一致：`root` / `label` / `content` / `help` / `helpItem` / `extra`。表单级配置会先合并，字段级同名配置在类型与样式上覆盖表单级：

<demo react="../demos/form-item-semantic.tsx" title="classNames / styles" description="表单级语义样式 + 单个字段覆盖 label 与 content" />

## 自定义组件中的错误提示

`FormItem.Help` 复用 FormItem 的标准帮助信息结构与展开/收起动画，适用于没有包在 `FormItem` 里的自定义字段组件：

```tsx
<FormItem.Help status="error" text="请输入名称" />
```

- `prefixCls` 可省略，默认与 `FormItem` 保持一致；样式类沿用 `-help` / `-error-help` / `-help-open` 规则。
- 容器带有 `data-formvk-help="error"` 标记，`Form` 的 `scrollToFirstError` 会据此定位第一个错误提示。
- 默认滚动错误提示的父节点：自定义组件应把 `FormItem.Help` 渲染在需要滚动的组件容器内；`focus: true` 时会在最近的 `[data-formvk-item]` 容器或提示父节点内查找控件并聚焦。

## 主题 Token

组件样式基于 antd 的 cssinjs 与 CSS 变量生成，可通过 `ConfigProvider` 的 `theme.components.<组件名>` 覆写。未覆写时使用下表中的默认值，默认值引用 antd 主题 token，明暗主题切换时自动跟随：

```tsx
<ConfigProvider
  theme={{
    components: {
      FormItem: {
        itemMarginBottom: 16,
        labelColor: '#1677ff',
      },
      FormHelp: {
        helpErrorColor: '#ff4d4f',
      },
    },
  }}
>
  <SchemaForm schema={schema} form={form} />
</ConfigProvider>
```

### FormItem

| Token | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `labelRequiredMarkColor` | `string` | `colorError` | 必填星号颜色 |
| `labelColor` | `string` | `colorTextHeading` | 标签文字颜色 |
| `labelFontSize` | `number` | `fontSize` | 标签字号 |
| `labelHeight` | `number` | `controlHeight` | 标签行高与最小高度基准 |
| `labelColonMarginInlineStart` | `number` | `marginXXS / 2` | 冒号前间距 |
| `labelColonMarginInlineEnd` | `number` | `marginXS` | 冒号后间距 |
| `itemMarginBottom` | `number` | `marginLG` | 表单项下间距 |
| `verticalLabelPadding` | `string \| number` | `0 0 paddingXS px` | `layout="vertical"` 时标签内边距 |

### FormHelp

`FormItem.Help` 的 token 通过 `theme.components.FormHelp` 配置：

| Token | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `helpColor` | `string` | `colorTextDescription` | 默认帮助文本颜色 |
| `helpErrorColor` | `string` | `colorError` | 错误态帮助文本颜色 |
| `helpWarningColor` | `string` | `colorWarning` | 警告态帮助文本颜色 |
| `helpSuccessColor` | `string` | `colorSuccess` | 成功态帮助文本颜色 |

## 属性

antd 参考：[Form.Item](https://ant.design/components/form-cn#formitem)。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `label` | `ReactNode` | 标签内容，传 `' '` 可隐藏标签但保留占位 |
| `colon` | `boolean` | 是否显示冒号 |
| `tooltip` | `ReactNode` | 标签后的提示内容 |
| `tooltipIcon` | `ReactNode` | 提示图标，默认问号图标 |
| `tooltipLayout` | `'icon' \| 'text'` | 提示展示方式 |
| `layout` | `'vertical' \| 'horizontal' \| 'inline'` | 单项布局，覆盖 FormLayout 配置 |
| `labelAlign` | `'left' \| 'right' \| 'start' \| 'end'` | label 对齐方式，`start` / `end` 跟随 LTR / RTL 方向 |
| `labelWrap` | `boolean` | label 是否允许换行 |
| `labelWidth` | `number \| string` | label 宽度，`'auto'` 为自适应 |
| `labelCol` | `number \| ColProps` | label 栅格配置；数字等价于 `span`，对象支持 `offset` / `flex` / `order` 与响应式断点 |
| `labelStyle` | `CSSProperties` | label 自定义样式 |
| `wrapperAlign` | `'left' \| 'right'` | 控件对齐方式 |
| `wrapperWidth` | `number \| string` | 控件宽度，`'auto'` 为自适应 |
| `wrapperWrap` | `boolean` | 控件是否允许换行 |
| `wrapperCol` | `number \| ColProps` | 控件栅格配置；数字等价于 `span` |
| `classNames` | `{ root?, label?, content?, help?, helpItem?, extra? }` | 语义化类名 |
| `styles` | `{ root?, label?, content?, help?, helpItem?, extra? }` | 语义化样式 |
| `wrapperStyle` | `CSSProperties` | 控件自定义样式 |
| `fullness` | `boolean` | 控件是否撑满整行 |
| `inset` | `boolean` | 隐藏两侧留白，并去掉内部控件边框，呈现内联编辑样式 |
| `bordered` | `boolean` | 是否显示边框，默认 `true` |
| `size` | `'small' \| 'default' \| 'large'` | 控件尺寸 |
| `addonBefore` | `ReactNode` | label 前置内容 |
| `addonAfter` | `ReactNode` | label 后置内容 |
| `extra` | `ReactNode` | 控件下方的补充说明；Schema 中取字段 `description` |
| `feedbackText` | `ReactNode` | 自定义校验信息，缺省取字段的 errors / warnings / successes |
| `feedbackStatus` | `'error' \| 'warning' \| 'success' \| 'pending'` | 反馈状态，校验中自动为 `pending` |
| `feedbackLayout` | `'loose' \| 'terse' \| 'popover' \| 'none'` | 反馈信息布局 |
| `feedbackIcon` | `ReactNode` | 自定义反馈图标 |
| `getPopupContainer` | `(node: HTMLElement) => HTMLElement` | popover 反馈的挂载节点 |
| `asterisk` | `boolean` | 是否显示必填星号，缺省跟随字段 `required` |
| `gridSpan` | `number` | 在 `FormGrid` 中占据的列数 |
| `className` / `style` | `string` / `CSSProperties` | 自定义类名与样式 |

### BaseItem

`BaseItem` 是不带 Formvk 字段连接的纯展示版本，属性与 `FormItem` 相同，可用于自定义装饰器或 [Editable](/components/editable) 等内部组合场景。
