# FormLayout

布局配置容器，`Form` 内部已内置一层，通常无需手动使用。`layout` / `labelAlign` / `wrapperAlign` / `labelCol` / `wrapperCol` 支持数组形式，并按 `breakpoints` 断点生效（容器宽度小于等于断点时命中对应下标）。

默认渲染 `<div>`，可通过 `component` 替换根容器；`Form` 内部使用 `component="form"` 直接渲染 `<form>` 根节点，不再额外包裹一层 `div`。

## 何时使用

- 需要在表单内部划分不同布局的区域时，用 `FormLayout` 包裹局部字段覆盖外层配置。
- 需要实现响应式布局（如窄屏自动切换为纵向布局）时，通过数组属性配合 `breakpoints` 声明。

## 方向（LTR / RTL）

`direction` 会同时设置根节点的 `dir` 属性并透传给内部 `ConfigProvider`，布局顺序、label 对齐、间距与 antd 控件都会一起镜像：

<demo react="../demos/form-layout-direction.tsx" title="direction：LTR / RTL" description="切换表单方向，查看 label 对齐、控件顺序与间距的镜像效果" />

## 布局方向

<demo react="../demos/form-layout-basic.tsx" title="layout：horizontal / vertical / inline" description="切换布局方向查看 label 与控件的排列变化；inline 下通过 wrapperWidth 固定控件宽度" />

## 宽度与对齐

<demo react="../demos/form-layout-width.tsx" title="labelWidth / wrapperWidth / labelAlign / wrapperAlign / labelWrap / wrapperWrap" description="统一设置 label 与控件的宽度、对齐与换行" />

## 栅格列宽

<demo react="../demos/form-layout-col.tsx" title="labelCol / wrapperCol" description="类 antd 栅格：label 占 4 列，控件占 8 列" />

<demo react="../demos/form-layout-col-props.tsx" title="ColProps" description="传入对象使用 span / offset / flex / order 等完整栅格能力" />

## 语义化样式

`classNames` / `styles` 按语义部位配置，键与 antd Form 一致：`root` / `label` / `content` / `help` / `helpItem` / `extra`。`root` 作用于表单根节点，其余部位通过上下文下发给所有子字段，字段级同名配置可以继续覆盖。

<demo react="../demos/form-layout-semantic.tsx" title="classNames / styles" description="表单级语义类名与样式，覆盖 label、控件内容、帮助信息与 extra" />

## 反馈、尺寸与边框

<demo react="../demos/form-layout-feedback.tsx" title="feedbackLayout / tooltipLayout / size / bordered / fullness" description="布局级别的反馈与视觉配置；bordered 关闭表单项边框" />

## 响应式与间距

<demo react="../demos/form-layout-responsive.tsx" title="breakpoints / direction / spaceGap / gridColumnGap / gridRowGap" description="拖动容器宽度查看断点切换效果" />

## 属性

antd 参考：[Form](https://ant.design/components/form-cn#api) 的布局相关属性。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `layout` | `'vertical' \| 'horizontal' \| 'inline'` 及数组 | `'horizontal'` | 布局方向 |
| `component` | `ElementType` | `'div'` | 根节点渲染容器；`Form` 内部传入 `'form'` |
| `onSubmit` | `FormEventHandler` | — | 根节点的 submit 事件，`component` 为 `form` 时生效 |
| `requiredMark` | `boolean \| 'optional' \| (label, { required }) => ReactNode` | `true` | 必填标记展示方式 |
| `variant` | `'outlined' \| 'filled' \| 'borderless' \| 'underlined'` | `'outlined'` | 控件变体，经 `ConfigProvider` 下发给表单内所有 antd 控件 |
| `labelAlign` | `'right' \| 'left' \| 'start' \| 'end'` 及数组 | `'right'` | label 对齐方式，`start` / `end` 跟随 LTR / RTL 方向；`layout='vertical'` 时 label 位于控件上方，按左对齐展示 |
| `labelWrap` | `boolean` | `false` | label 是否可换行 |
| `labelWidth` | `number \| string` | — | label 固定宽度 |
| `labelCol` | `number \| ColProps` 及数组 | — | label 栅格配置；数字等价于 `span`，对象支持 `span` / `offset` / `flex` / `order` 与响应式断点 |
| `wrapperAlign` | `'right' \| 'left'` 及数组 | `'left'` | 控件对齐方式 |
| `wrapperWidth` | `number \| string` | — | 控件固定宽度 |
| `wrapperCol` | `number \| ColProps` 及数组 | — | 控件栅格配置；数字等价于 `span` |
| `classNames` | `{ root?, label?, content?, help?, helpItem?, extra? }` | — | 语义化类名，`root` 作用于根节点，其余下发给子字段 |
| `styles` | `{ root?, label?, content?, help?, helpItem?, extra? }` | — | 语义化样式，字段级同名配置可覆盖 |
| `wrapperWrap` | `boolean` | `false` | 控件是否可换行 |
| `colon` | `boolean` | `true` | 是否显示冒号 |
| `size` | `'small' \| 'default' \| 'large'` | `'default'` | 控件尺寸 |
| `feedbackLayout` | `'loose' \| 'terse' \| 'popover' \| 'none'` | `'loose'` | 校验信息布局 |
| `tooltipLayout` | `'icon' \| 'text'` | `'icon'` | 提示信息布局 |
| `tooltipIcon` | `ReactNode` | 问号图标 | 提示图标 |
| `bordered` | `boolean` | `true` | 是否显示表单项边框 |
| `fullness` | `boolean` | `false` | 控件是否撑满整行 |
| `inset` | `boolean` | `false` | 是否隐藏两侧留白，内部控件样式覆盖见 [FormItem 的 inset 说明](/components/form-item#inset-样式覆盖) |
| `direction` | `'ltr' \| 'rtl'` | 继承 `ConfigProvider` | 文字方向，同时设置根节点 `dir` 并透传给内部 `ConfigProvider` |
| `spaceGap` | `number` | `8` | [Space](/components/space) 的默认间距 |
| `gridColumnGap` | `number` | `8` | [FormGrid](/components/form-grid) 的默认列间距 |
| `gridRowGap` | `number` | `4` | FormGrid 的默认行间距 |
| `breakpoints` | `number[]` | — | 响应式断点，数组属性按此切换取值 |
| `shallow` | `boolean` | `true` | 为 `true` 时只向下传递浅层配置，避免覆盖内层布局 |
| `prefixCls` | `string` | 继承 `ConfigProvider`（`'ant'`） | antd 类名前缀，不含结尾 `-` |
| `className` / `style` | `string` / `CSSProperties` | — | 自定义类名与样式 |

## 注意事项

- `Form` 已经渲染了一层 `FormLayout`，全表配置直接写在 `Form` 上即可，无需手动再包一层。
- `Form` 默认用 `component="form"` 直接渲染 `<form>` 根节点；单独使用 `FormLayout` 时默认渲染 `<div>`。
- 支持数组的属性（`layout` / `labelAlign` / `wrapperAlign` / `labelCol` / `wrapperCol`）与 `breakpoints` 一一对应：容器宽度 `<= breakpoints[i]` 时，取属性数组的第 `i` 项。
