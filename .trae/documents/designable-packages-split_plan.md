# designable 拆包重构实施计划（v2 · 按用户指定命名与 transformer 归属修订）

## 一、调研结论

### 蓝本与现状

- 蓝本（只读，禁止修改）：`/Users/bytedance/Desktop/formvk/designable/designable/`，是 **pindjs/designable 的 git submodule**（remote `git@github.com:pindjs/designable.git`）。分层：
  - `packages/react-settings-form`：schema 驱动的设置表单引擎 + 20 组通用控件（Color/Size/Position/Monaco/Drawer/BoxStyle/Border/Background/BoxShadow/Font/Display/Flex 等，含 less、locales）。
  - `formily/setters`：Formily 强相关 setter（`DataSourceSetter`、`ValidatorSetter`、`ReactionsSetter` 及其 `FieldPropertySetter/PathSelector`）+ locales。
  - `formily/transformer`：`transformToSchema` / `transformToTreeNode` 等双向转换。
  - `formily/antd/src`：每物料 `components/<X>` + `schemas/<X>` + `locales/{zh-CN,en-US}` + `shared.ts`（`createFieldSchema/createVoidFieldSchema/createComponentSchema`）+ `sources.ts` 资源清单 + `behavior.ts`。
- formvk 框架仓（独立 git 仓，非 submodule）：`/Users/bytedance/Desktop/formvk/designable/`，包名 `formvk-designable`，pnpm workspace 仅含 `packages/**`（core/react/shared/i18n/react-icons），构建约定 ESM + `tsc --noEmit && vite build`（@rollup/plugin-swc + vite-plugin-dts bundleTypes），根脚本 `build/test(vitest)/lint(oxlint)/format:check(oxfmt)`，React 19 + antd 6 + TS 6。`@formvk/designable-core@0.1.0-beta.1` 即此仓产物，但当前 antd 仓通过 npm beta 版本号引用，**两仓之间没有 workspace 链接**。
- 当前仓：`/Users/bytedance/Desktop/formvk/antd`（pnpm workspace `packages/*`），`packages/designer`（包名 `@formvk/designable-antd`）已完成设计器注册式重构，typecheck/lint/build 通过，CDP 真实拖拽回归 9/9 通过，dev server 端口 `127.0.0.1:5180`。
- 本机 `node_modules/@formvk` 已存在 beta.1 全部包（core/react/shared/i18n/react-icons、formvk `@formvk/core@1.2.0-beta.20`、`@formvk/react`、`@formvk/schema`、`@formvk/json-schema`、`@formvk/antd`），API 已核对（见下文“关键 API 事实”）。

### 已确认的目标决策

1. **深度还原 pind 体系**：schema 驱动设置面板、每物料 schemas/locales、FormVK 强相关 setters 全部移植，不做实用子集裁剪。
2. **适配当前已验证的 FormVK 数据模型，不整体回退到 Formily 节点模型**：
   - 节点 `componentName` = FormVK 组件名；`node.props` 是 schema 片段（`type/title/name/required/description/enum/x-validator/...` 无 `x-` 前缀的 FormVK 键），组件属性在 `props.componentProps` 下。
   - 保留现有 transformer 契约（`Form` 根、`STRUCTURAL_COMPONENT_NAMES = {Form,Object,Field}`、`dfNamePrefix/dfUniqueNames`、array 首子节点转 `items`、`__` 键剔除、`IFormDesignerPayload` 等）。
   - 不引入 pind 的 `x-component/x-component-props` 树模型；pind schemas 中的 `x-*` 键全部改写为 `@formvk/schema` 的无 `x-` 键（`component/componentProps/decorator/decoratorProps/reactions/validator/display/pattern`）。
3. **通用设置控件全量移植**（含 Monaco、react-color、全部 less），依赖以 `@formvk/*` + `antd` 为主。
4. **包命名与位置（用户明确指定，覆盖 v1 草案）**：
   - 通用设置包：**`@formvk/designable-antd-settings`**（不再使用 `@formvk/designable-react-settings-form` 命名；目录 `packages/designable-antd-settings`）。
   - FormVK setter 包：**`@formvk/designable-antd-formvk-setters`**（目录 `packages/designable-antd-formvk-setters`）。
   - transformer：**移出 antd 仓，放入 designable 项目目录** `/Users/bytedance/Desktop/formvk/designable/`，目录 `packages/formvk-transformer`（遵循该仓 `packages/**` 约定），包名保持 **`@formvk/designable-formvk-transformer`**。禁止改动 `designable/designable` submodule。

## 二、目标结构与职责

### antd 仓 `/Users/bytedance/Desktop/formvk/antd`（扁平 `packages/*`）

| 目录                                              | 包名                                     | 职责                                                                                                                                                           | 来源                                                                           |
| ------------------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `packages/designer`（保留目录，瘦身）             | `@formvk/designable-antd`                | 仅组件库 + Behavior + Resource + **每物料 schemas/locales** + `sources.ts`/`shared.ts`                                                                         | 现有 `src/materials/**`、`src/locale/zh-cn.json`；参照 pind `formily/antd/src` |
| `packages/designable-antd-settings`（新建）       | `@formvk/designable-antd-settings`       | schema 设置引擎 + 全部通用控件 + less/locales；导出 `SettingsForm`、`SchemaField`、控件与 `GlobalRegistry` 等价的注册能力                                      | 全量移植 pind `packages/react-settings-form/src`                               |
| `packages/designable-antd-formvk-setters`（新建） | `@formvk/designable-antd-formvk-setters` | `DataSourceSetter`/`ValidatorSetter`/`ReactionsSetter` + locales                                                                                               | 全量移植 pind `formily/setters/src`                                            |
| `packages/designer-app`（新建，private）          | `@formvk/designer-app`                   | 设计器应用外壳：`DesignerEditor/Toolbar/plugins/Preview/JsonView/runtime/defaults`、`panels/SettingsPanel`（过渡期保留，阶段 4 删除）、`playground/`、全局 CSS | 从 `packages/designer/src` 物理迁出                                            |

### designable 仓 `/Users/bytedance/Desktop/formvk/designable`（独立 git 仓）

| 目录                                  | 包名                                    | 职责                                                                                                                                                                           | 来源                                                   |
| ------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| `packages/formvk-transformer`（新建） | `@formvk/designable-formvk-transformer` | `nodeToSchema/transformToSchema/schemaToNode/transformToTreeNode/migrateLegacyTree/normalizeImportedJson`、`FORM_ROOT_NAME/STRUCTURAL_COMPONENT_NAMES`、`IFormDesignerPayload` | 从 antd 仓 `packages/designer/src/transformer.ts` 迁出 |

### 依赖关系（目标）

```
@formvk/designer-app (private, playground :5180)
  ├─ @formvk/designable-antd                    workspace:* (antd 仓)
  ├─ @formvk/designable-antd-settings           workspace:* (antd 仓)
  ├─ @formvk/designable-antd-formvk-setters    workspace:* (antd 仓)
  └─ @formvk/designable-formvk-transformer      link:../../../designable/packages/formvk-transformer (跨仓相对 link)

@formvk/designable-antd
  ├─ @formvk/designable-core / -react / -shared / -i18n   beta.1
  ├─ @formvk/antd, @formvk/core, @formvk/react, @formvk/schema
  └─ @formvk/designable-antd-formvk-setters    workspace:*（schemas 中直接引用 setter 组件，还原 pind 用法）

@formvk/designable-antd-formvk-setters
  ├─ @formvk/designable-antd-settings           workspace:*（FoldItem 等基础控件/样式）
  └─ @formvk/core / -react / -antd / -validator

@formvk/designable-antd-settings
  ├─ @formvk/designable-core / -react / -shared
  ├─ @formvk/core / -react / -antd / -schema
  └─ monaco-editor、react-color、react-tiny-popover、@monaco-editor/react、less 等

@formvk/designable-formvk-transformer（在 designable 仓）
  ├─ type-only: @formvk/designable-core（ITreeNode）、@formvk/schema（ISchema）
  └─ 编译产物零运行时依赖（import type 擦除），peerDependencies 声明上述两个包
```

事实核对：pind `formily/setters/src` 全量源码 **不 import transformer**；当前 antd 物料层（`src/materials/**`、`panels/**`）也不 import transformer，transformer 仅被 app 外壳 6 个文件消费（`index.ts/Toolbar.tsx/Preview.tsx/DesignerEditor.tsx/JsonView.tsx/defaults.ts`），因此跨仓外迁的消费面只有 app 包。

## 三、关键 API 事实（已核对 beta.1 / beta.20 d.ts）

- `IDesignerProps` 含 `propsSchema?: ISchema`、`defaultProps?`、`allowAppend/allowDrop/allowSiblings`、`droppable/deletable/cloneable` 等；`TreeNode` 含 `designerProps/designerLocales/getMessage(token)/setProps(props?): Promise<void>/takeSnapshot(type?)/serialize()`；`createBehavior/createResource` 已导出；注册中心为 `Registry` 类（旧 `GlobalRegistry` 仅存在于蓝本对应版本）。
- `@formvk/designable-react` 导出 `useSelectedNode/useOperation/useWorkbench/useSelected/usePrefix/IconWidget/SettingsPanel/ComponentTreeWidget/ResourceListWidget/observer` 等；**无 `NodePathWidget`**（需用 `useSelectedNode` + 面包屑自实现或不迁移该组件）。
- `@formvk/react@1.2.0-beta.20`：导出 `SchemaField`、`RecursionField`、`createSchemaOptions`、`createForm`、`FormConsumer` 等；**无 `createSchemaField`**。设置引擎用 `createSchemaOptions({ components, scope })` + `<SchemaField schema={...}/>`，或直接用 `@formvk/antd` 的 `SchemaForm`（必须显式传入 `form={createForm()}`）。
- `@formvk/schema` 键名无 `x-` 前缀：`component/componentProps/decorator/decoratorProps/reactions/validator/display/pattern`；`pattern` 是编辑态（editable/readOnly/disabled/readPretty），校验用 `validator`；`ISchema` 从 `@formvk/schema` 导出（transformer 改用此来源，替换现有 `@formvk/react` 的 type re-export）。
- `@formvk/antd` 已导出设置表单所需：`Form/FormItem/FormCollapse/FormGrid/FormLayout/FormTab/Space/Input/TextArea/InputNumber/Select/Radio/RadioGroup/Switch/Slider/DatePicker/TimePicker/TreeSelect/Cascader/ArrayItems/ArrayTable` 等（`packages/components/src/components/index.ts` 有 `voidComponents/arrayComponents/fieldComponents` 命名空间）。
- antd v6 注意：Select/TreeSelect/Cascader/DatePicker 用 `suffix` 而非 `suffixIcon`；Form `size` 用 `small/default/large`（旧 `middle` 映射 `default`）。
- `SettingsForm` 蓝本机制：`useSelectedNode()` → `createForm({ initialValues: node?.designerProps?.defaultProps, values: node?.props, effects })` → `useSnapshot(operation)` 监听 `onFieldInputValueChange('*')` 防抖 1s `operation.snapshot('update:node:props')` → `node.setProps(...)`；`useLocales` 从 `node.getMessage('settings.<token>')` / 全局消息取文案。
- 写回语义需在阶段 2 用 spike 确认 `node.setProps` 是浅合并还是整体替换；若整体替换，则表单 values 必须以 `node.props` 全量为基底（现状即如此），并在写回时保留未知键（`componentName/__*` 等），只提交 schema 编辑到的键，避免误删 `componentProps` 外的数据。

## 四、跨仓工程边界与依赖/锁文件方案（重点）

### 4.1 designable 仓改造（独立 git 仓 `/Users/bytedance/Desktop/formvk/designable`）

- 新增 `packages/formvk-transformer/`：
  - `package.json`：`name: "@formvk/designable-formvk-transformer"`、`version: "0.1.0-beta.1"`、`type: "module"`、`main/module: dist/index.js`、`types: dist/index.d.ts`、`files: ["dist"]`、scripts 对齐 `packages/core`（`build: tsc --noEmit && vite build`、`typecheck: tsc --noEmit`）；`peerDependencies`：`@formvk/designable-core: 0.1.0-beta.1`、`@formvk/schema: ^1.2.0-beta.20`；`devDependencies` 同仓 `workspace:0.1.0-beta.1`（core）与 `@formvk/schema`。
  - `vite.config.ts` 复制 `packages/core/vite.config.ts` 简化（swc 插件 + dts bundleTypes；无需 CSS）；`tsconfig.json` extends `../../tsconfig.json`；`tsconfig.build.json` 清空 paths、排除测试（参照 core）。
  - 源码：`src/index.ts`（现 `transformer.ts` 平移；`ISchema` 改从 `@formvk/schema` import type，`ITreeNode` 从 `@formvk/designable-core` import type）+ 可放 `__tests__/transformer.spec.ts`（把当前临时 `/tmp` 往返脚本沉淀为 vitest 用例，该仓已有 vitest）。
- 在 designable 仓执行 `pnpm install` 让 workspace 识别新包并更新该仓 `pnpm-lock.yaml`；执行 `pnpm --filter @formvk/designable-formvk-transformer build` 产出 dist 与 d.ts。
- 不提交 git（用户未要求）；不修改 `designable/designable` submodule 内任何内容。

### 4.2 antd 仓消费跨仓包

- `packages/designer-app/package.json` 增加：
  `"@formvk/designable-formvk-transformer": "link:../../../designable/packages/formvk-transformer"`
  （相对 `packages/designer-app` 三级到 `/Users/bytedance/Desktop/formvk`，再进入 designable 仓；pnpm `link:` 支持指向当前 workspace 之外的目录。）
- `packages/designer-app/tsconfig.json` 的 `paths` 与 `vite.config.ts` 的 `resolve.alias` 增加源码映射：
  `@formvk/designable-formvk-transformer` → `../../../designable/packages/formvk-transformer/src/index.ts`
  保证 dev/HMR/typecheck 直接吃 TS 源码；包的 `dist` 作为工具链与发布形态兜底（已在 4.1 构建）。
- 在 antd 仓执行 `pnpm install --no-frozen-lockfile` 更新本仓 lock（记录 link 解析），最后再做 frozen 校验。
- 风险与备选：link 路径依赖要求本机存在同级 `../designable` 仓，CI/全新克隆不满足。若后续需要可重复 CI，备选：① transformer 随 designable 仓发布 `0.1.0-beta.x` 后 antd 改用版本号；② `pnpm pack` 成 tgz 后 `file:` 依赖入库；③ 根 `pnpm.overrides` + `link:`。本计划默认本机 link 方案（契合当前两仓同机开发），在验证章节记录该前提。

### 4.3 antd 仓新建包的工程模板

- 三个新包均 ESM，`package.json`/`tsconfig.json`/`vite.config.ts` 复制现有 `packages/designer` 裁剪：
  - `designable-antd-settings`：lib 构建 external `react/react-dom/antd/@formvk/*/@ant-design/*/classnames`；**不 external monaco 相关**（或按蓝本拆 `dist/monaco` chunk 懒加载，首版直接打包/动态 import 均可）；开启 less（`additionalData` 视需要引入变量；蓝本 less 用 `@ant-prefix`/cssinjs token，移植时改为 antd v6 的 token 或保留 less 变量默认值）；`sideEffects: ["**/*.less","**/*.css"]`。
  - `designable-antd-formvk-setters`：同上，额外 external `@formvk/designable-antd-settings`（workspace 依赖）。
  - `designer-app`：`private: true`，保留 playground 多入口/单入口与 5180 端口；dev 直接跑 playground；构建产物为静态站（沿用现 `build:playground` 流程），不需要 lib 输出。
- 根 `package.json` 脚本更新：`designer` → `pnpm --filter @formvk/designer-app dev`；`designer:build` → app 构建；新增对三个包的 `typecheck/lint/build` 脚本或在验证时逐个 `pnpm --filter` 执行（根 `typecheck/build` 当前只 filter `@formvk/antd`，不覆盖设计器包，不能作为唯一门禁）。

## 五、分阶段实施（每阶段结束都保持可运行/可构建）

### 阶段 1：物理拆包，行为零变化（先搬迁、后增强）

1. designable 仓按 4.1 新建 `packages/formvk-transformer`，平移 `transformer.ts`，改 `ISchema` 来源，补 vitest 往返用例；install + build + test 通过。
2. antd 仓新建 `packages/designer-app`（private）：
   - 迁入 `src/DesignerEditor.tsx`、`Toolbar.tsx`、`plugins.tsx`、`Preview.tsx`、`JsonView.tsx`、`runtime.tsx`、`defaults.ts`、`panels/SettingsPanel.tsx`、`playground/`、`styles.css` 等应用资产（用 `git mv` 不可行：designer 包整体未提交，改用文件移动；移动后删除原位置）。
   - 这些文件中 transformer 的 import 改为 `@formvk/designable-formvk-transformer`；其余 `./materials`、`./locale`、`./icons`、`./components` 等对 designer 包内部模块的引用改为 `@formvk/designable-antd` 包名导入（需要 designer 包 barrel 暴露对应出口；若个别内部模块不适合公开，则在 app 内保留副本或在 designer 包新增显式 subpath export，优先 barrel 导出）。
   - 配置 package.json/tsconfig/vite（含 4.2 的 link + alias、5180 端口、`@` 或源码 alias 调整）。
3. `packages/designer` 瘦身：删除已迁文件与 `transformer.ts`，`src/index.ts` 仅保留物料/Behavior/Resource/locale 导出；确认无残留相对引用。
4. antd 仓 install；`pnpm --filter @formvk/designable-antd typecheck/build`、app typecheck/build、playground dev 启动；**先跑既有 9 项 CDP 回归**（此时设置面板仍是手写 `PropertySettings`，功能不允许回退）。
5. 里程碑产出：三仓边界清晰（designable 仓 transformer；antd 仓 designer 物料包 + app 应用包），link 打通，回归全绿后再进入控件移植。

### 阶段 2：`@formvk/designable-antd-settings`（全量通用设置能力）

1. 拷贝蓝本 `packages/react-settings-form/src` 全量到 `packages/designable-antd-settings/src`：
   - 根：`SettingsForm.tsx`、`SchemaField.tsx`、`registry.ts`、`types.ts`。
   - `components/`：`ColorInput`、`CornerInput`、`ImageInput`、`PositionInput`、`SizeInput`、`PolyInput`、`ValueInput`、`MonacoInput`（含 `format.ts/config.ts/themes/`）、`DrawerSetter`、`FoldItem`、`CollapseItem`、`InputItems` 及全部 `*.less`。
   - `setters/`：`BoxStyleSetter`、`BorderStyleSetter`、`BorderRadiusStyleSetter`、`BackgroundStyleSetter`、`BoxShadowStyleSetter`、`FontStyleSetter`、`DisplayStyleSetter`、`FlexStyleSetter` 及样式。
   - `effects/useSnapshot.tsx`、`effects/useLocales.tsx`、`locales/{en-US,zh-CN}.ts`、`shared/context.ts`、`shared/loadScript.ts`。
2. 导入/依赖替换（全包统一）：
   - `@pind/designable-core` → `@formvk/designable-core`；`@pind/designable-react` → `@formvk/designable-react`；`@pind/designable-shared` → `@formvk/designable-shared`（若 beta.1 未提供某工具，如 `globalThisPolyfill/isValid`，在包内 `shared/` 补最小实现，不新增外部依赖）。
   - `@formily/core` → `@formvk/core`；`@formily/react` → `@formvk/react`；`@formily/antd-v5` → `@formvk/antd`（优先用其导出的 `FormItem/Input/NumberPicker→InputNumber/Select/Radio/Switch/Slider` 等；缺失组件直接用 `antd`）；`@formily/reactive-react` → `@formvk/reactive-react`（若 beta 提供）或 `@formvk/react` 的 observer 等价物。
   - `ISchema` 改从 `@formvk/schema` 导入；schema 中 `x-component/x-decorator/x-component-props/...` 键全部去 `x-`。
   - `GlobalRegistry` 用法改为：设置控件内部文案走 `useLocales`（`node.getMessage` + 包内 `locales` 合并注册）；控件注册通过导出 `settingsComponents` 映射 + `SettingsForm` 的 `components` prop 传入 `SchemaField`（保留蓝本 `registry.ts` 的注册 API 形态，内部改为模块级 Map，供 app 与 setters 包扩展）。
3. 设置表单核心适配：
   - `SettingsForm` 用 `createForm({ values: node.props, effects() { useSnapshot?.(operation); 字段变化 → 防抖 → node.setProps(patch) } })`；先写最小 spike（Input + Switch 两个控件）验证：① 受控回显；② 写回是合并还是全量替换；③ `takeSnapshot/operation.snapshot` 撤销栈与画布 undo 贯通；④ 切换选中节点 form 重建。
   - 写回策略：以 `node.props` 全量为基底，仅把设置表单管理的顶层 key（或按 schema `name` 路径的 diff）merge 后 `node.setProps`，保留 `componentName/componentProps` 中未被当前面板管理的键与 `__` 元数据（参照现有 `SettingsPanel` 的 patch 习惯）。
   - 样式：保留全部 less；在包入口 `import './theme.less'`（或各组件自带 less），库构建产出 `dist/style.css`；确认 antd v6 CSS-in-JS 与 less 变量共存，`@ant-prefix` 等变量替换为 `ant`。
   - Monaco：保留 `loader`/CDN 与本地 npm 两种路径（蓝本 `MonacoInput/config.ts` + `loadScript`）；`monaco-editor`、`@monaco-editor/react` 为 dependencies，构建拆动态 chunk，避免拖垮首屏。
4. 包导出：`SettingsForm`、`SchemaField`、`registerSettingsComponents`（或蓝本同名 `GlobalRegistry` 适配层）、全部控件（供 setters 包与 app 复用）、`style.css`。
5. 验证：包级 typecheck/lint/build；在 app 中临时挂一个“实验设置页”或直接在阶段 2 末替换右侧面板（仅对 Input/Form 两类节点启用），人工验证控件渲染与写回，不破坏阶段 1 回归。

### 阶段 3：`@formvk/designable-antd-formvk-setters`

1. 拷贝蓝本 `formily/setters/src`：
   - `DataSourceSetter/`（`index.tsx` 及样式）、`ValidatorSetter/index.tsx`、`ReactionsSetter/`（`index.tsx/FieldPropertySetter.tsx/PathSelector.tsx/declarations.ts/properties.ts/helpers.ts/types.ts`）、`locales/`。
2. 导入替换同 2.2；基础控件（`FoldItem` 等）从 `@formvk/designable-antd-settings` 导入；`@formily/antd-v5` → `@formvk/antd` + `antd`。
3. 数据模型适配（关键）：
   - ReactionsSetter/DataSourceSetter 中读写的字段路径与 `x-*` 键改为 FormVK 无 `x-` 模型；表达式模板内 `$form.values["x-component"]`、`$self.value` 等改为 `$form.values.component` / `componentProps.xxx` 等真实路径，并核对 `@formvk/core` 的 reaction 作用域变量（`$self/$target/$deps/$form`）。
   - ValidatorSetter 的校验规则结构对齐 `@formvk/validator`（`required/format/pattern/message` 等），确认与现有 `props.required`、`rules` 的关系（当前物料把 required 写在 schema 顶层；需在 schema 适配层决定映射到 `validator` 还是保留顶层 `required`，以 `@formvk/schema`/`@formvk/json-schema` 实际消费为准——阶段 4 落地时用一个 Required 开关同时验证画布校验与导出 JSON）。
   - DataSourceSetter 产出的 `enum`/dataSource 结构保持与当前 `EnumEditor` 产物一致（`{label,value}` 数组写入 `props.enum` 或 `componentProps.options`，按物料真实消费位置确定，避免出现 Select 选项不更新）。
4. 包级 typecheck/lint/build；在 app 的设置表单注册三类 setter，先用手工 schema 片段验证打开/编辑/保存/撤销。

### 阶段 4：designer-antd 物料 schemas/locales 与 app 面板切换

1. 参照 `formily/antd/src/shared.ts` 在 `packages/designer/src/shared.ts` 实现 FormVK 版 schema 工厂：
   - `createFieldSchema(component, schema?)`：包装 `FormItem` decorator（`name/title/required/description` 映射到 `decoratorProps` 或 FormVK 顶层字段键，按 `SchemaField` 实际读取规则二选一，并在一个物料上跑通）。
   - `createComponentSchema(component, propsSchema)`：组件属性分组写入 `componentProps` 命名空间。
   - `createVoidFieldSchema(...)`：布局类（FormGrid/Space/FormLayout/FormItem）。
2. 为现有全部物料（见下“物料覆盖清单”）新增 `src/schemas/<Name>.ts` 与 `src/locales/zh-CN.ts`（可先合并为单文件 locale 字典，结构对齐蓝本 `Schema/components/<token>` 嵌套），在 behavior 注册处给每个物料 `designerProps.propsSchema` 挂上 schema、`designerLocales` 挂文案；`src/sources.ts` 导出资源图标分组（替代/收敛现有 `materials/index.tsx` 中 `Resource` 配置）。
3. 覆盖清单（不允许功能回退）：
   - 表单：`Form`（layout/size/colon/labelCol/wrapperCol）、`FormItem`、`FormGrid`（minColumns/maxColumns/minWidth）、`FormLayout`（layout）、`Space`（direction/size）。
   - 输入：`Input`（placeholder/maxLength/allowClear/disabled/readOnly）、`TextArea`（rows/count/showCount/maxLength）、`InputNumber`（min/max/step）、`Password`、`Search`、`AutoComplete`、`Show`。
   - 选择：`Select`、`TreeSelect`、`Cascader`、`RadioGroup`、`CheckboxGroup`、`Segmented`（均含枚举/数据源 setter）、`DatePicker`、`TimePicker`（含 showTime）、`Switch`、`Slider`、`Rate`、`Upload`。
   - 结构/展示：`Card`、`Divider`、`Tabs`、`Collapse`、`Tooltip`、`Alert`、`Typography/Text/Title/Paragraph`、`Button`、`Badge`、`Tag`、`Progress`、`Statistic`、`Empty`、`Result`、`Image`、`Avatar`。
   - 数组：`ArrayTable`（含 Column/Index/Addition/Remove/MoveDown/MoveUp 操作节点的 `OperationPreview` 占位，保留现有自研逻辑）、`ArrayItems` 配套。
   - 每个物料至少有“基础/样式/（适用时）校验与数据源”分组；样式分组统一挂阶段 2 的 `BoxStyleSetter/FontStyleSetter/...`。
4. `DesignerEditor.tsx` 右侧改为：
   ```tsx
   <SettingsPanel title="属性设置">
     <SettingsForm
       components={{
         DataSourceSetter,
         ValidatorSetter,
         ReactionsSetter,
         // 其余通用控件由 settings 包默认注册表提供
       }}
     />
   </SettingsPanel>
   ```
   删除过渡的 `panels/SettingsPanel.tsx`（`PropertySettings`）及其在 app 内的引用；节点 ID/component/type 等只读元信息做成 SettingsForm 顶部固定只读区或 schema 中的只读字段，保证不丢失。
5. 保留现有拖放唯一命名（`dfNamePrefix/dfUniqueNames`）、array `items` 转换、旧树迁移、裸 schema/payload 归一化（均已在 transformer 包与 `defaults.ts` 中）。
6. `packages/designer/src/index.ts` 仅导出物料注册、resources、locales、shared/schema 工具与类型；移除全部 app/预览/transformer 再导出（同步更新 app 的导入）。

### 阶段 5：全量验证与收尾

1. designable 仓：`pnpm install`（lock 更新）、`pnpm --filter @formvk/designable-formvk-transformer typecheck/build/test`、`pnpm lint`、`pnpm format:check`（仅对新增包范围）。
2. antd 仓：`pnpm install --no-frozen-lockfile` 后各包分别：
   `pnpm --filter @formvk/designable-antd typecheck`、`... lint`、`... build`；
   `pnpm --filter @formvk/designable-antd-settings typecheck/lint/build`；
   `pnpm --filter @formvk/designable-antd-formvk-setters ...`；
   `pnpm --filter @formvk/designer-app ...`（按其脚本）。
   最后 `pnpm install --frozen-lockfile`（在 link 相对路径存在的本机应通过；若 lock 对 link 记录有问题，记录并改用 4.2 备选方案）。
3. 格式化：对两仓新增/修改目录运行各自 oxfmt（antd 仓用 `pnpm exec oxfmt`，designable 仓用其根脚本），不格式化 submodule 与无关历史文件。
4. 浏览器回归（CDP 真实鼠标，禁止合成 DragEvent）：启动 `http://127.0.0.1:5180/`，重跑既有 9 项（物料入画布、选中、属性编辑、删除、撤销/重做、Outline 树、FormGrid/Space 布局、ArrayTable 操作、Preview/JSON 导出往返），并新增：
   - 每个分组设置控件可渲染；Monaco/Color/Size/Position/BoxStyle 等全量控件可打开编辑；
   - DataSource/Validator/Reactions 三个 setter 打开→编辑→保存→撤销；
   - 设置编辑后画布即时更新、撤销栈可回退、导出 JSON 键为无 `x-` 的 FormVK 形态且可重新导入还原；
   - 无新增业务 console error（antd v6 `Alert message deprecated` 类警告已知可接受）。
5. 构建产物检查：designer 与两个设置库 `dist/index.js` + `dist/index.d.ts` + `dist/style.css` 齐全；app playground 静态构建可打开。

## 六、主要文件改动清单

**designable 仓（新增）**

- `/Users/bytedance/Desktop/formvk/designable/packages/formvk-transformer/package.json`
- `.../tsconfig.json`、`.../tsconfig.build.json`、`.../vite.config.ts`
- `.../src/index.ts`（由 antd 仓 `packages/designer/src/transformer.ts` 迁入并改 ISchema 来源）
- `.../src/__tests__/transformer.spec.ts`

**antd 仓新增**

- `packages/designable-antd-settings/`（package/tsconfig/vite + 从蓝本全量移植的 `src/**`，含 less、locales、Monaco）
- `packages/designable-antd-formvk-setters/`（package/tsconfig/vite + `src/**`）
- `packages/designer-app/`（package/tsconfig/vite/index.html + 迁入的 `playground/**` 与应用源码）
- `packages/designer/src/schemas/**`、`packages/designer/src/locales/**`、`packages/designer/src/shared.ts`、`packages/designer/src/sources.ts`

**antd 仓删除/移动**

- `packages/designer/src/transformer.ts` → designable 仓（删除原件）
- `packages/designer/src/{DesignerEditor,Toolbar,plugins,Preview,JsonView,runtime,defaults}.tsx?`、`panels/**`、`playground/**`、应用级 css → `packages/designer-app/src/`（或 app 根）
- 阶段 4 末删除 app 内过渡 `SettingsPanel.tsx`
- `packages/designer/src/index.ts` 收敛为物料 barrel；根 `package.json` 脚本与 `pnpm-workspace.yaml`（已含 `packages/*`，无需改 glob）、`pnpm-lock.yaml` 更新。

**不改动**

- `/Users/bytedance/Desktop/formvk/designable/designable/**`（pind submodule，只读蓝本）
- 现有 `packages/components`（`@formvk/antd`）与 `packages/formvk` 源码，除非移植中发现必须补的导出（届时单独说明、最小改动）。

## 七、风险与对策

1. **跨仓 link 与锁文件/CI**：相对 `link:` 依赖要求两仓同机相邻；本机开发可接受，frozen-lockfile 前需实测。若失败或需 CI，改为 designable 仓发 beta 版本号 / `file:` tgz；`tsconfig paths` + vite alias 保证源码联调不受 dist 影响。
2. **写回语义不清**：`node.setProps` 合并/替换未在 d.ts 明确，阶段 2 先做 spike 并以“全量基底 + key 级 patch”保底；所有写回走 operation snapshot，保证撤销。
3. **FormVK 无 `createSchemaField`、schema 无 `x-` 前缀**：不能照抄蓝本 `SchemaField.tsx`；用 `createSchemaOptions`/`SchemaForm` 重写注册层，并在一个物料上端到端验证 decorator/componentProps 映射后再批量铺 schema。
4. **Reactions/Validator 路径差异**：Formily 蓝本的 `x-component*` 表达式路径全部要改写；先在 Input/Select 上验证 reaction 与校验真实生效，再铺复杂 setter。
5. **antd v6 + React 19 与蓝本 antd-v5 控件 API 差异**：`suffix`、Form size、Descriptions/Grid、弹层定位等逐个适配；优先使用 `@formvk/antd` 已封装组件，缺失再直接用 antd v6。
6. **Monaco/less 构建**：Monaco 体积大，动态 import/chunk 拆分；less 变量与 CSS-in-JS 共存需在首个控件移植时打通 `dist/style.css`，避免后期集中爆样式问题。
7. **迁移期可运行性**：严格按阶段 1“先物理搬迁且保留旧设置面板”→ 阶段 2/3 新包独立验证 → 阶段 4 切换；任何阶段 app 与 designer 包都保持 typecheck/build 通过，避免大爆炸式重写。
8. **未提交代码安全**：antd 仓 designer 包当前为 untracked，移动文件即“剪切”；阶段 1 开始前先确认现有文件清单（必要时先 `git add -N` 或打包备份到 `/tmp`），防止移动中丢失。不会替用户提交 git。
9. **根门禁不覆盖设计器包**：根 `typecheck/build` 只 filter `@formvk/antd`，必须对每个新包显式 `pnpm --filter` 执行并记录结果。

## 八、验收标准

- 两个 git 仓各自 install/typecheck/lint/build 通过；designable 仓 transformer 单测通过；antd 仓 frozen-lockfile 在本机成立（或已记录替代消费方案）。
- 四个包职责与命名符合本计划（`@formvk/designable-antd`、`@formvk/designable-antd-settings`、`@formvk/designable-antd-formvk-setters`、`@formvk/designer-app`），transformer 位于 designable 仓 `packages/formvk-transformer` 且包名 `@formvk/designable-formvk-transformer`；pind submodule 零改动。
- 5180 playground 既有 9 项 CDP 回归全部通过；新增设置面板、三类 FormVK setter、全量通用控件与 schema 分组人工/CDP 验证通过。
- 导出 JSON 保持现有 FormVK 契约（无 `x-` 键、`Form` 根、array items 规则、`df*` 元数据剔除），并可重新导入还原；旧手写面板删除后无功能回退。
