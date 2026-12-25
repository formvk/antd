# 开发规则（DEV_RULES）

适用于本仓库（`@formvk/antd-monorepo`）。改动代码前请先阅读；`AGENTS.md` 仅做入口引用，详细约定以本文为准。

## 1. 仓库与包结构

- pnpm workspace：
  - `packages/components`：`@formvk/antd` 运行时组件库（FormVK + antd v6 桥接）。
  - `packages/settings`：`@formvk/designable-antd-settings` 设计器设置面板与 setter。
  - `packages/plugins`：`@formvk/designable-antd-plugins` antd 设计器通用插件。
  - `playground/`：`@formvk/designer-playground`（private），顶层参考项目 / 示例应用。
- 旧包目录 `packages/designer`、`packages/designable-antd-settings`、`packages/designable-antd-formvk-setters` 已删除，不要恢复或重新创建旧目录；当前设置与插件包分别位于 `packages/settings`（`@formvk/designable-antd-settings`）与 `packages/plugins`（`@formvk/designable-antd-plugins`）。
- 设计器 JSON 转换不再单独建包，不引入 `@formvk/designable-formvk-transformer`，转换代码内聚在 `playground/src/containers/designer/transforms`。
- `packages/components` 分类映射保持单一语义：`fieldComponents` 只放有值的字段组件，`voidComponents` 只放无值的布局 / 装饰 / 操作组件，`arrayComponents` 只放值为数组的字段组件（`ArrayItems`、`ArrayCards`、`ArrayCollapse`、`ArrayTabs`、`ArrayTable`、`SelectTable`）；同一个组件不得同时出现在 `voidComponents` 与 `arrayComponents` 中，`Index` / `Addition` / `Copy` / `Remove` / `MoveUp` / `MoveDown` / `SortHandle` / `ArrayBaseItem` / `ArrayItemsItem` / `ArrayTableAddition` 等操作组件只归 `voidComponents`。

## 2. playground 分层与目录约定

```
playground/src/
  main.tsx                 入口（不要包 React.StrictMode，core beta.20 effect cleanup 会清空 settings 表单 heart effects）
  App.tsx                  挂载容器
  styles/global.css        仅保留 html/body/#root 基础重置，禁止堆叠组件样式
  sources/                 设计态物料（一组件一 kebab 文件夹 + shared 公用层）
  forms/                   运行时表单业务层（参考 platform 约定）
    components/            createSchemaOptions 合并 @formvk/antd 各类组件 + 业务字段（OptionsProvider / f）
    hooks/                 useFormPreset 等业务 hooks
    shared/                公用工具/占位（无内容时 export {}）
    index.ts               barrel，导出 components + hooks
  containers/designer/
    DesignerContainer.tsx  设计器容器（聚合 sources / settings / plugins / forms）
    defaults.ts            初始示例树
    plugins/               业务自定义插件（businessPlugins）
    transforms/            schema/tree 导入导出与归一化
    widgets/               设计器业务组件（一组件一文件夹）
    style.less             容器宿主 / Logo / 面板滚动修正等容器级样式
```

- 不再在 `src/` 下建游离的 `designer/` 目录；widgets、plugins、transforms 统一归属 `containers/designer/`。
- 参考项目 `/Users/bytedance/Desktop/formvk/platform` 的目录约定（forms 的 `components/hooks/shared`、`export {}` 占位、`createSchemaOptions` 等）可用于对照。

## 3. 物料（sources）开发规则

- `sources/<kebab-case>/` **一个组件一个文件夹**，默认包含：
  - `index.tsx`：按 pindjs 风格导出物料：
    ```tsx
    const InnerSelect = (props: Props) => <FormvkSelect {...props} />
    const Behavior = createBehavior({ ... })
    const Resource = createResource(...)
    export const Select = Object.assign(InnerSelect, { Behavior, Resource })
    ```
    不要再声明 `MaterialComponent` 类型，也不要给组件挂静态 `.Behavior` / `.Resource` / `.Control` 属性；字段物料的 `InnerX` 直接使用 `@formvk/antd` 的连通组件，不再手写 antd 原子组件 + `useField` / `toOptions`。
  - `schema.ts`：该组件自己的设置面板 schema，统一使用 `f.xxx` DSL（`f.Object({ ... })` + `f.Input()` / `f.Switch()` 等）声明，不写裸 `{ type, component, decorator }` 对象；无设置项时不传参调用 `createFieldSchema()` / `createVoidFieldSchema()`，或导出 `undefined` 占位并在注释说明。统一复用 `playground/src/forms/components/index.ts` 的 `createSchemaOptions` 生成的 `f`：`@formvk/designable-antd-settings` 中的设置组件直接从该包导入，通过 `f.Field({ component: SizeInput })` / `f.Void(properties, { component: CollapseItem })` 引用，不注册进全局组件表，也不要另建独立 f 封装、默认注册表或额外 patch。设置面板的 `FormItem` 装饰器由 `packages/settings/src/SettingsForm.tsx` effects 中的 `useFormItem` 按 `defaultDecorator` 语义补齐（普通字段已有 title 且未声明 decorator）；自带标签的样式 Setter / ValidatorSetter 通过 schema 的 `decorator: null` 显式关闭。
  - 子 schema（如 `CSSStyle`、`FormItem`、`createComponentSchema` 内的分组）只声明 `f.xxx(...)` 返回的 creator，不要在定义处调用 `()`；交给最终顶层 schema（如 `createFieldSchema` / `createVoidFieldSchema` / 根 `schema`）统一执行展开。
  - 设计器设置 schema 中的“组件默认展示值”保留在 `componentProps.defaultValue` / `defaultChecked`，仅用于配置器回显组件默认值，不进入字段值也不写回节点 props；不要把它改成字段顶层 `default`。选项数据统一用顶层 `enum`，不要写 `componentProps.options` / `treeData`。
  - `locale.ts`：该组件自己的文案，统一导出 `locale` 并直接赋值给该组件 Behavior 的 `designerLocales`；不要再用 `shared/locales/allLocales.ts` 聚合导出或全局注册物料文案。
  - `style.less`（有组件专属样式时）：组件样式，并在 `index.tsx` 引入。
- 公用且无注册语义的内容放 `sources/shared/`：`Field.tsx`、`primitives.tsx`、`shared/style.less`、`schema/`（f DSL、createFieldSchema 等工厂与通用片段）、`locales/Component.ts`（Form 继承的基础样式文案）。物料文案不再走全局聚合。
- **公用文案由 `Field` 承载**：`sources/field/locale.ts` 的 `designerLocales` 提供字段属性、分组、通用组件属性 / 容器属性、样式等公用文案；其他物料 Behavior 配置 `extends: ['Field']`。`Field` 行为 selector 为 `() => true` 以贡献公共 `designerLocales`，其 `designerProps` 仅对 `node.componentName === 'Field' && !node.props.component` 的兜底节点生效，避免覆盖具体物料的 `propsSchema`。
- **原生 designable 写法**：每个组件亲自显式编写 `const Behavior = createBehavior(...)` / `const Resource = createResource(...)`，再 `Object.assign` 到 `InnerX` 导出，禁止再封装 `defineMaterial` / `createMaterialResource` / `createLeafMaterial` 等物料工厂；也禁止再引入 `shared/controls.tsx` 这类集中原子层或 `FieldFrame` / `PreviewGuard`。
- 字段物料直接复用 `@formvk/antd` 导出的连通组件（如 `Select`、`Input`），不在物料里重复写 `useField` / `dataSource -> options` 适配；容器/结构物料自行实现画布外壳。

### 3.1 数据模型（FormVK + pindjs 节点模型）

- 字段节点按 pindjs 约定：`node.componentName` 固定为 `Field`，真实 FormVK 组件名放在 `node.props.component`（如 `Input`、`Select`）。
- 容器 / 结构节点（`Form`、`FormGrid`、`GridColumn`、`FormLayout`、`Space`、`Object`、`ArrayItems`、`ArrayTable`、`Column`、`Operations`、`Addition`、`ArrayTableAddition`、`Remove`、`Copy`、`MoveUp`、`MoveDown`、`Index`、`Button`）仍用组件名作为 `node.componentName`。
- Resource 中字段元素统一写 `componentName: 'Field', props: { component: 'Input', ... }`；容器 Resource 内嵌字段 children 同样如此。
- 组件属性放在 `node.props.componentProps`；标题、必填、description、enum、decoratorProps 等直接放在 `node.props`。
- **Schema 保持简洁**：字段默认类型即 `string`，不要写冗余的 `type: 'string'`；设置 `title` 后自动使用 `FormItem` 装饰器，不要写冗余的 `decorator: 'FormItem'`。装饰器开关默认开启（`decorator !== null`），只有显式关闭时才写 `decorator: null`；Field 预览与 Preview 运行态都按此规则解析，导出 schema 保持干净。
- 禁止使用 Formily 的 `x-component` / `x-component-props` 等 `x-` 前缀键；转换/导出产物中不得出现 `x-` 键。
- 导出 schema 时字段节点保留 `props.component` 为 `schema.component`，容器节点用 `componentName` 写入 `schema.component`；无 `name` 时使用 `node.id`（transforms 的 `childKey` 兜底）。**禁止**重新引入 `uniqueizeDroppedNames`、`dfNamePrefix`、`dfUniqueNames` 等拖入重命名/标记机制。
- 根级拖入模板不写泛化 `name`（避免同级冲突）；数组行/表格列模板内的语义名（如 `name` / `email` / `operations`）保留。
- 默认属性不要写冗余值：core 默认 `deletable/cloneable/draggable = true`、`droppable = false`。只有需要覆盖默认值时才写（例如 Form 根组件 `deletable: false, cloneable: false`，可放置容器 `droppable: true`）。不要写 `deletable: undefined`、`cloneable: undefined`、`droppable: false`、`propsSchema: undefined` 这类噪音。
- 不要写过度防御代码：`node.id` 必然非空，`useTreeNode()` / `useComponents()` / `useForm()`（严格模式，无参调用）在对应 Provider 内由框架保证可用，直接使用；禁止 `node.id ?? 'field'`、`node?.id`、`entry?.Control ?? MissingControl` 这类无意义兜底。确需安全读取 context 时才用 safe 形式（如 `useForm(true)`）并显式处理 `undefined`。

## 4. 设计态 RecursionField 渲染与控件解析

- 字段物料 `sources/field/index.tsx` 的 props 直接就是 `ISchema`（节点 props 即 schema 片段），不要再声明 `MaterialCanvasProps` 等自定义入参类型；把它组装为字段 schema（`name` 用 `node.id`，`component` 用解析后的控件引用，装饰器按字段规则挂 `FormItem`）后通过 `RecursionField` + schema 渲染。
- **不要自定义 `Field` 渲染封装**（如基于 `ReactiveField` 的 `shared/Field.tsx` 或 `packages/settings` 内的 `compat/Field.tsx`，两者均已删除）。需要在组件内声明子字段时直接使用 `<RecursionField schema={...} name={...} basePath={...} />`：`component` / `decorator` 传组件引用，`componentProps` / `decoratorProps` 传 props，可选项用 `enum`。
- 控件从 `ComponentTreeWidget` 传入的 `designerComponents` 解析：`Field` 通过 `useComponents()` 按 `node.props.component` 取 `components[componentName]`（无 `component` 的兜底 `Field` 回落 `Input`）。不要再使用静态 `X.Control` 或直接从运行时 `@formvk/antd` 的 `fieldComponents` 取控件。
- `designerComponents` 同时提供 `Field` 字段渲染入口与各物料控件（以及容器物料），`ComponentTreeWidget` 用它们注册 Behavior 并解析字段控件。
- 物料 `InnerX` 直接使用 `@formvk/antd` 的组件（connected 组件自带 `useField` 与 `dataSource -> options / treeData` 映射）；不要写 `toOptions` / 手写设计态 atom 层。
- 画布 `Form` 使用普通 `createForm()`（不要开启 `designable: true`，该模式会跳过 schema reactions，导致 `RecursionField` 无法把 schema 状态写入字段）；字段 schema 变化时销毁旧字段，由 `ReactiveField` 按新 schema 重建，`form/index.tsx` 负责提供 `FormProvider` 与布局上下文。

## 5. transforms（JSON 转换与导入）

位置：`playground/src/containers/designer/transforms/`

- 对外能力：`nodeToSchema` / `transformToSchema`、`schemaToNode` / `transformToTreeNode`、`normalizeImportedJson`。
- `normalizeImportedJson` 只接受三种当前格式：设计器树、`{ form, schema }` 载荷、裸 FormVK schema；只做当前结构归一化，不做旧版格式兼容（不要恢复旧版 `node.componentName` 直接表示字段组件名的迁移分支）。
- 导出时不做无意义的内部键过滤（项目无 `__` / `df*` 元信息）；保持导出 JSON 干净：无 `x-`、无 `df*`。

## 6. widgets 与样式规则

- `playground/src/containers/designer/widgets/` 下**每个 widget 一个文件夹**：`index.tsx` + `style.less`（纯 Provider 无样式可不建 style.less）；统一由 `widgets/index.ts` 导出。
- **样式不要全部写在一个文件里**：
  - `src/styles/global.css` 只放全局基础重置。
  - 容器宿主/Logo/面板修正放 `containers/designer/style.less`。
  - 每个 widget 的样式放自己的 `style.less`；物料专属样式放该物料文件夹的 `style.less`；公用画布样式放 `sources/shared/style.less`。
  - 在对应 `index.tsx` 中 `import './style.less'`，并加 `// eslint-disable-next-line import/no-unassigned-import` 保持 oxlint 0 warning。
- playground 使用 **Less**（`playground` 的 devDependencies 保留 `less`）。重复 BEM 前缀必须用 `&` 嵌套（如 `.df-json { &-view {} &-toolbar {} }`），子选择器、伪类同理。
- 样式类名拼接统一使用模板字符串（如 `` `${prefix}-header` ``），不要使用 `prefix + '-header'` 这类字符串加法。
- 不保留已失效或重复的样式（如空画布提示已由 `@formvk/designable-antd-plugins` 的 cssinjs 提供，不再在全局 CSS 重复定义；`.df-settings-*` 等旧样式已删除）。

## 7. settings 与 plugins 包

### `@formvk/designable-antd-settings`

- 样式统一沿用 `@formvk/antd` 的 `genStyleHook`（antd `genStyleHooks` + Design Token）方案：`packages/settings/src/styling/component-token.ts` 声明组件 token，组件通过 `usePrefix` 获取语义前缀并调用 `const [hashId, cssVarCls] = useXxxStyle(prefix)`，根节点挂载 `cls(prefix, hashId, cssVarCls, className)`，样式在 `styles.ts` 中按 `componentCls` 嵌套编写；禁止再自建 `createStyles` 或引入 `.less` / `.css` 或导出 `style.css`。
- 保留原 `dr-*` 语义类名作为外部覆盖/查询钩子，子元素使用 `prefix + '-xxx'` 语义类；不要恢复随机 scope 类名方案。
- 迁移期保留的 `@formvk/antd` 设置组件、三个 setter（DataSourceSetter / ValidatorSetter / ReactionsSetter）与 `SettingsForm` 均在包内维护。
- `SettingsForm` 基于 `@formvk/antd` 的 `SchemaForm` 封装，不维护自定义 `SchemaField` 或内置 `schemaComponents` 表；antd 组件通过外层 `OptionsProvider` / `components` 解析，设置控件在 schema 中用组件引用直接声明。
- 已知 designable beta.1 适配约束：
  - `SettingsForm` 必须用 `<TreeNodeProvider value={node}>` 包裹（beta.1 的 `useTreeNode()` 缺 Provider 会直接抛错）。
  - FormVK `RecursionField` 只有通过 `name` prop 才会创建根 array 字段：`ValidatorSetter` 使用 `<SchemaField name="rules" ... />`；`DataSettingPanel` 通过根 object schema 的 `properties.map` 承载数组字段。
  - `ValidatorSetter` 内层不要嵌套 antd `<Form>`，使用 `FormProvider`。
- 设置面板 schema 的组件名直接使用 `@formvk/antd` 名称（如 `InputNumber`），不要保留蓝本别名兼容（`NumberPicker` 已移除）。

### `@formvk/designable-antd-plugins`

- 通用插件包，必须保持 tree-shakeable：单入口 ESM 构建（`sideEffects: false`，不暴露 `./plugins/*` / `./presets/*` 子路径），顶层保持纯声明，避免模块级副作用；工厂函数/纯调用使用 `/*@__PURE__*/` 或 `/*#__NO_SIDE_EFFECTS__*/` 标注，确保消费方按命名导出引入时未使用的插件不会被打包。
- 样式同样使用 `@formvk/antd` 的 `genStyleHook` + Design Token 方案，保留 `df-*` 语义类作为外部覆盖钩子，不引入 `.less` / `.css` 文件。
- 插件用 `IDesignerPlugin = { name, setup(ctx) }`，通过 `ctx.slots.register(name, { id, component, order })` 注册槽位；beta.1 可用槽位包括 `toolbar.left/right`、`composite.nav-item`、`composite.header-actions`、`settings.empty`、`resource.search`、`aux.selector`、`aux.actions`、`canvas.empty`。
- 提供一键预设（`presets/full.ts` 的 `antdDesignerPlugins`）与按需预设（`presets/minimal.ts` 的 `minimalDesignerPlugins`）；preset 只做聚合，不引入无关实现。
- 业务专属插件不放该包，放 `playground/src/containers/designer/plugins/`。

## 8. 新项目原则：不留兼容逻辑

本项目是全新项目，不保留旧版本/旧 schema/旧蓝本的兼容代码与说明：

- 不写旧版树迁移、旧版 `node.componentName` 字段节点兼容分支、`__` 内部键过滤。
- 不保留仅用于导入旧 schema 的兼容物料（曾用于旧 schema 预览的 `password / auto-complete / mentions / checkbox / radio / date-range-picker / time-range-picker / color-picker / segmented / transfer / upload / upload-dragger` 目录已删除）。
- 不保留蓝本组件名别名（`NumberPicker` → `InputNumber`，`Radio` → `RadioGroup` 已移除）。
- 不保留未使用的公共 locale / 样式 / 属性（如 `MaterialCanvasProps.component`、旧蓝本 locale 文件、空 schema 的 `propsSchema: undefined`）。

## 9. 工具链与验收门禁

- 常用命令：
  - 启动 playground：`pnpm designer` 或 `pnpm --filter @formvk/designer-playground dev`（默认 `http://127.0.0.1:5180/`）。
  - 单包校验：`pnpm --filter @formvk/designer-playground {typecheck,lint,build}`；`pnpm --filter @formvk/designable-antd-settings {typecheck,build}`；`pnpm --filter @formvk/designable-antd-plugins {typecheck,lint,build}`。
  - 全仓门禁：`pnpm -r typecheck && pnpm -r lint && pnpm -r build`。
  - 各包统一使用 `vite.config.ts` 库构建配置（参考 `packages/components/vite.config.ts`），通过 `scripts/vite-plugin-external.ts` 的 `externalizeDepsPlugin()` 自动读取当前包同级 `package.json` 的 `dependencies` + `peerDependencies` 作为 external（同时匹配包名与子路径；可传入 `packageJsonPath` 覆盖路径），不要硬编码 external 前缀；源码引入的第三方包必须同步声明到对应 `package.json`。
  - 依赖/workspace 变更后：先 `pnpm install --no-frozen-lockfile` 更新 lockfile，验收时跑 `pnpm install --frozen-lockfile`。
  - `playground` 通过 [vite.config.ts](../playground/vite.config.ts) 的 alias 与 [tsconfig.json](../playground/tsconfig.json) 的 paths 直接指向 `packages/settings/src` 与 `packages/plugins/src` 源码，修改这两个包后热更新即可生效，无需先 build；`dist` 仅用于发布产物与包自身校验。
- 浏览器验收必须使用真实交互（真实点击、输入、拖拽等 CDP 事件），禁止用合成 DragEvent 绕过真实拖拽。
- 设置面板写回有 300ms 防抖，自动化验证需等待后再断言。
- 不主动执行 `git commit` / `git push`。
- 不主动创建计划外的 `*.md` 文档；文档变更需有明确需求。
- 只读蓝本目录 `/Users/bytedance/Desktop/formvk/designable/designable/**` 不修改。
