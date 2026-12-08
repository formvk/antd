# 弹窗表单

基于 `PopupModel` 的弹窗表单容器，提供 `ModalForm`（对话框）、`DrawerForm`（抽屉）与 `PopoverForm`（气泡卡片）三种形态，并通过 `PopupForm` 按 `type` 统一渲染。

## 何时使用

- 新增 / 编辑数据需要一个独立的表单弹窗。
- 希望弹窗的打开、关闭、表单重建与提交后关闭都由模型统一管理。
- 需要在 Modal、Drawer 与 Popover 之间切换，而不改动业务逻辑。

## 基础用法

<demo react="../demos/popup-form.tsx" title="Modal / Drawer 切换" description="同一 PopupModel 与 schema，通过 type 切换弹窗形态" />

`type` 省略时渲染 `DrawerForm`；`type="modal"` 渲染 `ModalForm`；`type="popover"` 渲染 `PopoverForm`，此时 `children` 作为触发弹层的锚点元素。

## PopupForm 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | `'modal' \| 'drawer' \| 'popover'` | `'drawer'` | 弹窗形态，决定渲染 `ModalForm`、`DrawerForm` 还是 `PopoverForm` |
| 其他 | `ModalFormProps \| DrawerFormProps \| PopoverFormProps` | — | 按 `type` 透传给对应表单组件 |

## PopupModel

| 成员 | 说明 |
| --- | --- |
| `visible` | 弹窗是否可见 |
| `form` | 当前表单实例，`open` 时按传入值重建 |
| `open(values?, initialValues?)` | 重置表单并打开弹窗 |
| `close()` | 关闭弹窗 |
| `onSubmit()` | 校验并提交，提交函数返回真值时自动关闭 |

构造函数接收提交函数与表单选项，提交函数返回真值时才关闭弹窗。

## 属性

### ModalForm

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `popup` | `PopupModel` | — | 弹窗表单模型，内部复用模型创建的 form 实例，必需 |
| `onOk` | `(e) => boolean \| void \| Promise<boolean \| void>` | — | 点击确定时触发，返回 `false` 阻止提交 |
| `onCancel` | `(e) => boolean \| void \| Promise<boolean \| void>` | — | 点击取消时触发，返回 `false` 阻止关闭 |
| `schema` / `scope` / `components` / `children` | 同 [SchemaForm](/containers/schema-form) | — | 表单内容 |
| 其他 | `ModalProps` | — | 透传给 antd `Modal`，`open`、`confirmLoading` 由容器接管 |

### DrawerForm

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `popup` | `PopupModel` | — | 同 `ModalForm`，必需 |
| `onOk` / `onCancel` | 同上 | — | 同 `ModalForm` |
| `okText` | `ReactNode` | antd locale 的 `Modal.okText` | 确定按钮文案 |
| `cancelText` | `ReactNode` | antd locale 的 `Modal.cancelText` | 取消按钮文案 |
| `okButtonProps` | `ButtonProps` | — | 透传给确定按钮 |
| `cancelButtonProps` | `ButtonProps` | — | 透传给取消按钮 |
| `schema` / `scope` / `components` / `children` | 同 [SchemaForm](/containers/schema-form) | — | 表单内容 |
| 其他 | `DrawerProps` | — | 透传给 antd `Drawer`，`open`、`onClose`、`footer`、`size` 由容器接管 |

### PopoverForm

<demo react="../demos/popover-form.tsx" title="气泡卡片表单" description="以按钮作为锚点，在 Popover 中编辑并提交" />

<demo react="../demos/popover-form-footer.tsx" title="自定义操作区" description="通过 footer 替换默认按钮，自定义内容可直接使用 usePopup 读取模型" />

<demo react="../demos/popover-form-semantic.tsx" title="classNames / styles" description="通过语义化类名与样式定制弹层内容区与操作区" />

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `popup` | `PopupModel` | — | 弹窗表单模型，外部传入，必需 |
| `children` | `ReactNode` | — | 触发弹层的锚点元素，不可作为 SchemaForm 的表单内容 |
| `onOk` / `onCancel` | `(e?) => boolean \| void \| Promise<boolean \| void>` | — | 同 `ModalForm`；`onCancel` 由关闭弹层触发时没有事件参数 |
| `okText` / `cancelText` | `ReactNode` | antd locale 的 `Modal.okText` / `cancelText` | 操作按钮文案 |
| `okButtonProps` / `cancelButtonProps` | `ButtonProps` | — | 透传给默认操作区的确定 / 取消按钮 |
| `footer` | `ReactNode` | 取消 / 确定按钮 | 自定义操作区，传 `null` 隐藏操作区 |
| `classNames` | `{ root?, container?, arrow?, title?, content?, footer? }` | — | 语义化类名 |
| `styles` | `{ root?, container?, arrow?, title?, content?, footer? }` | — | 语义化样式 |
| `schema` / `scope` / `components` | 同 [SchemaForm](/containers/schema-form) | — | 表单内容 |
| 其他 | `PopoverProps` | — | 透传给 antd `Popover`，`open`、`content`、`onOpenChange` 由容器接管 |

`classNames` / `styles` 中 `root` / `container` / `arrow` / `title` / `content` 透传给 antd `Popover`，`footer` 作用于 `PopoverForm` 的操作区；自定义 `footer` 渲染在 `PopupProvider` 内，可直接调用 `usePopup()` 读取当前弹窗模型。

## 行为说明

- 点确定时先触发 `onOk`，未返回 `false` 才调用 `popup.onSubmit()`。
- 点取消时先触发 `onCancel`，未返回 `false` 才调用 `popup.close()`。
- `popup` 统一由外部传入；`ModalForm` / `DrawerForm` / `PopoverForm` 会把模型注入内核 `PopupProvider`，表单内容可通过 `usePopup()` 读取当前弹窗模型。
- 抽屉底部按钮文案默认取 `ConfigProvider` locale 中的 `Modal.okText` / `Modal.cancelText`，可通过 `okText` / `cancelText` 覆盖。
- 校验中与提交中按钮通过 `popup.form.submitting` 显示 loading。
- 提交函数返回假值时表单保持打开，便于展示服务端错误。
- 表单内容继承应用最外层的 `OptionsProvider`，通常无需再传 `components`；弹窗内容通过 portal 渲染，上下文依然有效。

## 与 CrudTable 组合

[CrudTable](/containers/crud-table) 的新增 / 编辑弹窗内部即使用 `PopupForm`，默认抽屉形态，可通过 `popupProps`、`addProps`、`editProps` 配置形态与属性：

```tsx
<CrudTable
  table={table}
  add={addSchema}
  edit={editSchema}
  popupProps={{ type: 'modal', width: 520 }}
  editProps={{ title: '编辑用户' }}
/>
```

合并顺序为 `默认值 → popupProps → addProps / editProps`，同时设置时后者生效。
