# playground 分层重构 + settings/plugins 新包实施计划

> 状态：**待批准**（Plan Mode 单一审批门）
> 仓库：`/Users/bytedance/Desktop/formvk/antd`（`@formvk/antd-monorepo`，pnpm workspace，当前 `packages/*`）
> 日期：2026-12-24

## 一、调研结论（Repository Research）

### 1.1 用户目标（本轮两条指令合并）

1. 仓库新增两个包：
   - **`packages/settings`**：放各种设计器配置组件，样式统一用 **antd 的 cssinjs** 实现（替代 less）。
   - **`packages/plugins`**：antd 设计器**通用插件**，支持「一键接入」与「按需选择接入」，必须 **tree-shakeable**。
2. 仓库**最顶层新增 `playground/` 目录**，它是一个「普通项目示例」，分层约定参考 `/Users/bytedance/Desktop/formvk/platform`（AGENTS.md「前端包目录结构」）与 pindjs `formily/antd` 的物料内聚注册：
   ```
   playground/
     sources/<component>/index.tsx   # 设计态组件（挂 Behavior/Resource）
     sources/<component>/schema.tsx  # 该组件的 props schema
     sources/<component>/locale.ts   # 国际化文本
     forms/components/               # 业务端运行时组件（platform forms 约定）
     forms/hooks/                     # 表单相关 hooks
     forms/index.ts                   # 导出 components + hooks
     containers/designer/             # 设计器容器，聚合 sources / settings / plugins / forms
     designer/widgets/               # 业务方设计器业务组件
     designer/plugins/               # 业务方自定义插件
   ```
3. 用户已拍板的推进策略（AskUserQuestion 2026-12-24）：
   - 新两包：**新建 `packages/settings` + `packages/plugins`，渐进迁入**；旧包保留到迁移验收后，删除另走审批。
   - playground：**直接迁移现有 `packages/designer-app` 到顶层 `playground/`**（保留 git 跟踪），迁移后按新分层重构。
   - 首批范围：**一次性全量铺开**（目录/barrel/构建/别名 + settings 全量控件 cssinjs 化 + plugins 全量迁入 tree-shake + playground 接入全部已回归物料）。
   - cssinjs：**使用依赖树已有的 `@ant-design/cssinjs@2.1.2`**（antd 6.7.2 内部同版），不引入 antd-style。

### 1.2 参考项目事实

- **platform**（`/Users/bytedance/Desktop/formvk/platform`，`@platform/monorepo`）：
  - `packages/pc/src/forms/{components,hooks,shared}` + `forms/index.ts` 仅做 barrel（`export * from './components' …`）；空目录的 `index.ts` 写 `export {}`，不用 `.gitkeep`。
  - `forms/components/index.ts` 用 `@formvk/react` 的 `createSchemaOptions({ components:{...antdFieldComponents, ...业务}, voidComponents, arrayComponents, defaultDecorator:'FormItem' })` 导出 `OptionsProvider` 与 `f`。
  - 依赖方向：`containers → forms / charts / components`；`components` 不反向依赖。
  - platform 的样式目前仍用 less（`style.less` + stylelint），**cssinjs 是用户对本次新 settings 包的额外指定，不是 platform 现状**。
  - platform 消费发布版 `@formvk/antd@1.1.0-beta.7`，仓内**没有**设计器实现，设计器侧以本仓为准。
- **pindjs 蓝本**（`/Users/bytedance/Desktop/formvk/designable/designable/formily/antd/src/components/<Name>/preview.ts(x)`）：单物料内聚三件套——组件 + `X.Behavior = createBehavior({ selector, designerProps:{ propsSchema }, designerLocales })` + `X.Resource = createResource(...)`；`sources.ts` 聚合，playground 用 `<ComponentTreeWidget components={{...sources}}>` 与 `<ResourceListWidget sources={Object.values(sources)} />` 同一注册面。
- **新一代 designable**（`/Users/bytedance/Desktop/formvk/designable/packages`，与本仓依赖的 `@formvk/designable-core/react@0.1.0-beta.1` 同构）：
  - `ComponentTreeWidget` 挂载时自动 `registry.registerDesignerBehaviors(components)`（读静态 `.Behavior`，支持 `extends` 拓扑排序）。
  - `TreeNode.designerProps / designerLocales` 按命中的 behaviors 实时合并；`node.getMessage(token)` 自动合并节点级 `designerLocales`。
  - 插件契约：`IDesignerPlugin = { name: string; setup(ctx: IDesignerPluginContext): void | (()=>void) }`，`ctx.slots.register(name,{id,component,order})`；beta.1 槽位仅 `toolbar.left/right`、`composite.nav-item`、`composite.header-actions`、`settings.empty`、`resource.search`、`aux.selector`、`aux.actions`、`canvas.empty`（**无 settingsContent**，故 SettingsForm 作为 `<SettingsPanel>` children 是 beta.1 下的正确适配）。

### 1.3 本仓可复用资产（已通过 typecheck/lint/build/CDP）

- `packages/designer`（`@formvk/designable-antd@0.1.0-beta.1`）：
  - 画布物料 `src/materials/{fields,layouts,arrays,form,structural}.tsx` + `define.tsx`（`defineMaterial` 已挂官方 `createBehavior`）+ `behavior.ts`（含已验证的 `dfNamePrefix/dfUniqueNames` 拖入唯一化）。
  - 全量 schema `src/schemas/**`（含 `shared.tsx` 工厂、`materialSchemas.ts` 聚合、`FormItemSwitcher.tsx`）与 locale `src/locales/**`（`register.ts` 批量注册）。
  - 覆盖且 CDP 回归过：Input/TextArea/InputNumber/Select/RadioGroup/CheckboxGroup/Switch/Slider/Rate/DatePicker/TimePicker/Cascader/TreeSelect、Form/FormGrid/GridColumn/FormLayout/Space、ArrayItems/ArrayTable 及 Column/Operations/Addition/Remove/MoveUp/MoveDown/Index。
- `packages/designable-antd-settings`：`SettingsForm.tsx`、`SchemaField.tsx`（`DefaultSettingsComponents`）、`registry.ts`、`effects/{useLocales,useSnapshot}`、21 个控件目录、16 个 less、`locales/*`（zh-CN/en-US/ko-KR）。
- `packages/designable-antd-formvk-setters`：`DataSourceSetter`、`ValidatorSetter`、`ReactionsSetter`（含 compat 组件映射与 `GlobalRegistry` fallback 绑定）。
- `packages/designer-app`（`@formvk/designer-app`，private，当前 5180）：
  - Vite 以 `packages/designer-app/playground/` 为站点根（`index.html` + `src/main.tsx`，main 引用 `../../src/DesignerEditor`，**不可包 StrictMode**）。
  - `src/DesignerEditor.tsx`（Engine/Registry/ locale 注册/`<Designer messages={engine.registry.i18n.locales}>`/Workbench 布局/三类 setter 注入）、`Toolbar.tsx`、`JsonView.tsx`、`Preview.tsx`、`runtime.tsx`、`defaults.ts`、`plugins.tsx`（AuxSelector/AuxActions/CanvasEmpty 业务插件）、`styles.css`。
  - `vite.config.ts` alias：`@formvk/designable-antd → ../designer/src/index.ts`、`@formvk/designable-formvk-transformer → ../../../designable/packages/formvk-transformer/src/index.ts`，dedupe React/FormVK 核心包，端口 `127.0.0.1:5180`。
- 跨仓 transformer：`/Users/bytedance/Desktop/formvk/designable/packages/formvk-transformer`（`@formvk/designable-formvk-transformer`，7/7 测试通过；playground 经 alias 消费其 `src`）。
- 运行时组件库：`packages/components`（`@formvk/antd@1.1.0-beta.7`，工作区 `workspace:*`）。

### 1.4 关键技术约束

- `@ant-design/cssinjs@2.1.2` **不导出 `createStyles`**；可用：`useStyleRegister`、`useCacheToken`、`StyleProvider/createCache`、`Theme/createTheme`、`Keyframes` 与类型 `CSSObject/CSSInterpolation`。settings 包内自带一个 ~30 行的 `createStyles` helper（`useToken()` 取 token + `useStyleRegister` 按 `path:['designer-settings', component, hash]` 注册），对外保持 `const useStyles = createStyles(({ token }) => ({ root: {...} }))` 的开发体验。
- 新包直接 `import '@ant-design/cssinjs'` 需在各自 `package.json` 显式声明 `"@ant-design/cssinjs": "2.1.2"`（当前仅作为 antd 的传递依赖存在于 store），随后 `pnpm install` 从 store 链接，不引入新版本。
- React 19.3 / antd 6.7.2 / TypeScript ~6 / Vite 8（rolldown）；包构建沿用现有 `tsc --noEmit && vite build --config vite.lib.config.ts` + `unplugin-dts` 模式（参考 `packages/designable-antd-settings`）。
- `@formvk/designable-react@0.1.0-beta.1` 的设置面板没有 settingsContent 插槽；继续用 children 注入 `SettingsForm`。
- 全局规则：不主动 git commit；不删旧包（删除需单独确认）；拖拽验证必须真实 CDP（禁止合成 DragEvent）；浏览器验证期间不重复启动 dev server（迁移期间旧 PID 会随目录移动失效，按本计划在新位置重启并记录新 command id）。

## 二、目标目录与包设计

### 2.1 新包命名（计划审批点；如有命名偏好请在批准时直接批改）

| 目录                | 包名（提议）                             | 职责                                                                                                                             | 产物                                                         |
| ------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `packages/settings` | `@formvk/designer-settings`              | 设计器配置控件 + schema 驱动 SettingsForm + 三类重型 setter；cssinjs 样式；tree-shakeable 命名导出                               | ESM JS + d.ts（**不产出 CSS 文件**，运行时 cssinjs 注入）    |
| `packages/plugins`  | `@formvk/designer-plugins`               | antd 设计器通用插件（slot 插件对象 + 其 widget + cssinjs 样式）；一键 preset 与按需子路径                                        | ESM JS + d.ts，`sideEffects:false`，每插件独立 export 子路径 |
| `playground/`       | `@formvk/designer-playground`（private） | 顶层普通示例工程：sources 物料三件套 + forms 业务表单层 + containers/designer 聚合 + designer/widgets、designer/plugins 业务扩展 | vite dev/build，端口 5180                                    |

> 若希望包名更贴近 `@formvk/designable-antd-*` 家族（如 `@formvk/designable-antd-settings-v2`）或更短（`@formvk/settings`），批准计划时注明，全局替换仅涉及新包 package.json 与 playground 依赖。

### 2.2 顶层 playground 目标树（迁移完成态）

```
playground/
  index.html                     # git mv 自 packages/designer-app/playground/index.html
  package.json                   # 改名 @formvk/designer-playground，依赖新两包 + workspace 包
  vite.config.ts                 # root 改为包根；alias 指向 ../packages/* 与 ../../designable/...
  tsconfig.json
  src/
    main.tsx                     # 由旧 playground/src/main.tsx 迁移，渲染 containers/designer
    App.tsx                      # 薄入口：<DesignerContainer/>
    styles/global.css            # 合并旧 styles.css + playground.css 中宿主/重置样式
    sources/                     # ★ 设计态物料（pind 风格三件套，全量铺开）
      index.ts                   # barrel：designerComponents / designerResources / sources
      shared/
        createDesignerMaterial.tsx  # 由 defineMaterial+behavior 收敛的物料工厂（内聚 schema/locale/resource）
        uniqueNames.ts           # 迁移 behavior.ts 的 dfNamePrefix/dfUniqueNames 逻辑
      input/{index.tsx,schema.tsx,locale.ts}
      text-area/ … input-number/ select/ radio-group/ checkbox-group/
      switch/ slider/ rate/ date-picker/ time-picker/ cascader/ tree-select/
      form/ form-grid/ grid-column/ form-layout/ space/
      array-items/ array-table/ column/ operations/ addition/ remove/ move-up/ move-down/ index/
    forms/                       # platform 约定：业务端表单层
      index.ts                   # export * from './components'; export * from './hooks'; export * from './shared'
      components/
        index.ts                 # createSchemaOptions 合并 @formvk/antd 映射 + 业务字段，导出 OptionsProvider/f
        BusinessTextField/       # 一个真实业务字段范例（value/onChange/disabled）
          index.tsx
      hooks/
        index.ts                 # 示例 hook：useFormPreset()（返回默认 schema/components 预设）
      shared/index.ts            # 占位 barrel（export {} 或放表单公共方法）
    containers/
      designer/
        index.tsx                # 对外导出 DesignerContainer
        DesignerContainer.tsx    # 迁移旧 DesignerEditor.tsx：Engine + Provider + 布局 + 新 settings/plugins 聚合
    designer/
      widgets/
        index.ts                 # barrel
        Toolbar.tsx              # 迁移旧 src/Toolbar.tsx
        JsonView.tsx             # 迁移旧 src/JsonView.tsx
        Preview.tsx              # 迁移旧 src/Preview.tsx
        RuntimeForm.tsx          # 迁移旧 src/runtime.tsx
      plugins/
        index.ts                 # barrel：businessPlugins
        businessPlugins.tsx      # 旧 plugins.tsx 中业务专属 branding/文案；通用部分改由 packages/plugins 提供
```

### 2.3 packages/settings 目标结构

```
packages/settings/
  package.json          # exports: '.' 全量 + './components/*' 子路径；sideEffects:false
  tsconfig.json
  vite.lib.config.ts    # 复制自 designable-antd-settings（去掉 style.css 产物管线）
  src/
    index.ts            # 全量 barrel（SettingsForm/SchemaField/settingsComponents/registerSettingsLocales/各控件）
    core/               # 迁移 SettingsForm.tsx、SchemaField.tsx、registry.ts、effects/、shared/context、types
    styling/
      createStyles.ts   # 基于 useStyleRegister + useToken 的内部 helper
      tokens.ts         # 可选：设计器设置面板 token 适配
    components/
      inputs/           # ColorInput / ImageInput / BackgroundImageInput / MonacoInput / ValueInput /
                        # SizeInput / PositionInput / CornerInput / InputItems / PolyInput
      layout/           # CollapseItem / FoldItem / DrawerSetter
      styles/           # Background/BorderRadius/Border/BoxShadow/Box/Flex/Font/Display StyleSetter
      setters/
        data-source/    # 迁自 formvk-setters DataSourceSetter（含 DataSettingPanel/TreePanel/Header/Title/shared）
        validator/      # ValidatorSetter
        reactions/      # ReactionsSetter（含 PathSelector/FieldPropertySetter/TypeView/declarations/properties）
    locales/            # 由旧 locales 聚合迁入：zh-CN.ts/en-US.ts/ko-KR.ts + register.ts
```

- 每个迁移控件：`styles.less` → 同目录 `styles.ts`（`createStyles(({ token, css }) => …)`，颜色/圆角/间距优先取 token，保留必要的静态布局 CSSObject）；删除该控件对 `./styles.less` 的 import。
- 组件内多语言：能拆 `locale.ts` 的按控件拆（数据源/响应器/校验器文案量大），通用 `settings.*` 仍由 `locales/*.ts` 聚合 + `registerSettingsLocales(registry)` 注册（保持 `SettingsForm/useLocales` 现有解析链不回归）。
- tree-shake：每个控件命名导出 + `src/components/index.ts` 聚合；`package.json` 的 `exports` 暴露 `./components/*`；主入口 barrel 不写副作用样式。

### 2.4 packages/plugins 目标结构

```
packages/plugins/
  package.json          # exports: '.' 与 './plugins/*'、'./presets/*'；sideEffects:false
  tsconfig.json
  vite.lib.config.ts
  src/
    index.ts                       # 命名导出全部插件 + 类型
    plugins/
      aux-tools/
        index.tsx                  # auxToolsPlugin: 注册 aux.selector + aux.actions
        widgets/AuxSelector.tsx    # 迁自 designer-app/src/plugins.tsx
        widgets/AuxActions.tsx
        styles.ts                  # df-aux-* / 复制删除按钮 cssinjs
      canvas-empty/
        index.tsx                  # canvasEmptyPlugin（注册 canvas.empty）
        widgets/CanvasEmpty.tsx
      panels/
        index.tsx                  # panelsPlugin: nav-item/header-actions/settings-empty/resource-search
        widgets/{NavItem,HeaderActions,SettingsEmpty,ResourceSearch}.tsx  # 参考 designable playground/plugins/panels.tsx
      view-tools/
        index.tsx                  # 通用 设计/预览/JSON/Markup 视图切换（仅移植 beta.1 可用 API）
      screen-tools/
        index.tsx                  # PC/Responsive 切换（若依赖 beta.1 缺失 API 则在计划执行时降级/跳过并记录）
    presets/
      full.ts                      # export const antdDesignerPlugins = [auxTools, canvasEmpty, panels, viewTools, …]
      minimal.ts                   # 仅 auxTools + canvasEmpty
```

- 插件只依赖 `@formvk/designable-react` 的 slot 契约与 `@formvk/designable-react-icons`/antd；不 import playground 业务代码。
- 一键接入：`import { antdDesignerPlugins } from '@formvk/designer-plugins'`；按需：`import { auxToolsPlugin } from '@formvk/designer-plugins/plugins/aux-tools'`。

## 三、分阶段实施步骤（依赖有序，每阶段有门禁）

> 执行时用 TodoWrite 按阶段维护进度；每个 Phase 结束跑对应门禁，失败先修复再进入下一阶段。除计划文档外，批准前不改仓库文件；批准后从 Phase 1 开始。

### Phase 0 · 基线确认

1. 记录当前基线：`pnpm -r typecheck`、`pnpm -r lint`、`pnpm -r build` 全绿（上一轮已验证，执行时复跑留证）；记录 5180 当前监听进程（`lsof -nP -iTCP:5180 -sTCP:LISTEN`，当前为 PID 43822，工作目录指向旧路径，移动后该 vite 会失效，不杀用户其他进程，仅在需要时 Stop 自己启动的后台命令）。

### Phase 1 · 直接迁移 designer-app → 顶层 playground（**先零架构变化恢复 5180**）

1. `git mv packages/designer-app playground`（目录整体移动，保留历史）。
2. 拍平嵌套站点：
   - `git mv playground/playground/index.html playground/index.html`
   - `git mv playground/playground/src/main.tsx playground/src/main.tsx`，并把其 import 从 `../../src/DesignerEditor` 改为 `./DesignerEditor`（本阶段旧 `src/*` 仍在 `playground/src/`）。
   - `git mv playground/playground/src/playground.css playground/src/playground.css`；删除空的 `playground/playground/`；`playground/playground-dist/` 是构建产物，加入 `.gitignore`（若已被 git 跟踪则 `git rm -r --cached`，不删本地文件）。
3. 改 `playground/vite.config.ts`：`root: resolve(rootDir)`（index.html 现位于包根）；alias 修正：
   - `@formvk/designable-antd` → `resolve(rootDir, '../packages/designer/src/index.ts')`
   - `@formvk/designable-formvk-transformer` → `resolve(rootDir, '../designable/packages/formvk-transformer/src/index.ts')`（playground 与 designable 仍同为 `/Users/bytedance/Desktop/formvk` 下兄弟目录：antd 根 = playground/..，故 `../designable/...`）。
   - 保留 dedupe 与 5180 host/port；`build.outDir` 改为 `resolve(rootDir, 'dist')`。
4. `playground/package.json`：name 改 `@formvk/designer-playground`；scripts 保持 `dev: vite`、`build: vite build`、`typecheck`、`lint: oxlint src`。
5. `pnpm-workspace.yaml` 的 packages 增加 `- 'playground'`；根 `package.json` 脚本中 `designer` 与 `designer:playground` 的 filter 改为 `@formvk/designer-playground`（`designer:build` 仍指向旧 `@formvk/designable-antd`，本阶段不动）。
6. `pnpm install`（workspace 图变化 + 包改名；不升级版本）。
7. **门禁 G1**：`pnpm --filter @formvk/designer-playground typecheck` 通过；在新位置后台启动 `pnpm --filter @formvk/designer-playground dev`（记录新 command id），CDP 冒烟：打开 `http://127.0.0.1:5180/` → 页面渲染 → 选中“部门” → 打开“配置可选项”看到 研发/设计/产品（证明旧包链路在迁移后完好）。

### Phase 2 · 新包骨架 + cssinjs 基座

1. 建 `packages/settings`、`packages/plugins`：package.json/tsconfig（继承 `../../tsconfig.base.json` 或镜像现有包 tsconfig）、`vite.lib.config.ts`（复制 settings 现用 lib 配置，settings 去掉 CSS 产物与 less 处理）、`src/index.ts` 占位 barrel。
2. 两包 package.json 声明：`"type":"module"`、`sideEffects:false`（settings 因 cssinjs 运行时注入同样无全局副作用）、`peerDependencies:{ react:">=18", "react-dom":">=18", antd:"^6.0.0" }`、`dependencies` 加 `"@ant-design/cssinjs":"2.1.2"`（plugins 还依赖 `@formvk/designable-react`、`@formvk/designable-react-icons`、`@ant-design/icons`），settings 依赖 `@formvk/designable-antd`? —— **否**：settings 不反向依赖物料包；它依赖 `@formvk/designable-react`、`@formvk/react`、`@formvk/core`、`@formvk/antd`(workspace)、`@formvk/designable-antd-formvk-setters` 所需 core 类型按迁移合并。
3. settings `src/styling/createStyles.ts`：基于 `useToken` + `useStyleRegister` 的 helper（执行时先用一个最小组件在 playground 验证注册/卸载无泄漏）。
4. `pnpm install` 链接 cssinjs 到新包。
5. **门禁 G2**：两包 `typecheck` 与空 `build`（产出 dist/index.js + d.ts）通过。

### Phase 3 · settings 全量迁入并 cssinjs 化

1. 按 §2.3 用 `git mv` 迁移控件目录与 setter 目录（保留文件历史）；先整体移动再改 import，避免手工重建。
2. 迁移 `core/`（SettingsForm/SchemaField/registry/effects/types/shared）与 `locales/`。
3. 逐控件把 16 个 less 改写为 co-located `styles.ts`（createStyles token 化），删除 less import；全局仅保留必要的 keyframes（如有，用 cssinjs `Keyframes`）。
4. 控件命名导出 + 子路径 exports + 全量 barrel；setters 三个组件的内部依赖（DataSourceSetter 的 Tree/Header/Title、ReactionsSetter 的 PathSelector/Monaco 声明加载、ValidatorSetter 的 FoldItem）一并迁入并修正相对路径。
5. 合并旧 `designable-antd-settings` 与 `designable-antd-formvk-setters` 的 `locales`（去重，保留 zh-CN 全量、en/ko 现有覆盖度），导出 `registerSettingsLocales(registry)` 与 `settingsLocales`。
6. **门禁 G3**：`pnpm --filter @formvk/designer-settings typecheck/lint/build` 全绿；dist 无 `.css` 产物；写一个临时 node/vite 子路径导入检查 tree-shake（`import '@formvk/designer-settings/components/ColorInput'` 可解析，执行后删除临时检查文件）。

### Phase 4 · plugins 全量迁入并 tree-shake 化

1. 按 §2.4 迁移 `designer-app/src/plugins.tsx` 的 Aux* 与 CanvasEmpty；研读并移植 `~/Desktop/formvk/designable/playground/react/src/plugins/{aux-tools,panels,view-tools,screen-tools}.tsx` 中与 beta.1 兼容的通用插件（逐文件注明来源与裁剪原因）。
2. 旧 `styles.css` 中 `.df-aux-*`、`.df-canvas-empty*` 等**插件 widget 样式**迁入对应 `styles.ts`（cssinjs）；宿主布局样式留待 Phase 5 进 `playground/src/styles/global.css`。
3. 每插件独立目录 + 命名导出 + `presets/full.ts`、`presets/minimal.ts`；配置 `exports` 子路径与 `sideEffects:false`。
4. **门禁 G4**：`pnpm --filter @formvk/designer-plugins typecheck/lint/build`；用临时 esbuild/vite build 验证只引入 `auxToolsPlugin` 时产物不包含 panels/view 插件模块（tree-shake 证据写入总结）。

### Phase 5 · playground 分层重构 + sources 全量物料三件套

1. 建目录骨架与所有 barrel `index.ts`（空目录按 platform 约定写 `export {}`）。
2. **sources 迁移（核心）**：
   - 先落 `sources/input/{index.tsx,schema.tsx,locale.ts}` 作为标准样板（index 导出设计态组件并用 `createDesignerMaterial` 内聚 Behavior+Resource；schema 迁自 `packages/designer/src/schemas/Input.ts`/`shared.tsx` 中 Input 段；locale 迁自 `packages/designer/src/locales` 的 Input 段）。
   - 按同一模式批量迁移其余 §1.3 清单物料到 kebab 目录；共享的 schema 工厂保留在 `sources/shared/`（由 `packages/designer/src/schemas/shared.tsx` 迁移），跨物料共享 locale 保留 `sources/locales/` 聚合作为补充（物料级 `locale.ts` 优先）。
   - `uniqueizeDroppedNames` 迁入 `sources/shared/uniqueNames.ts` 并在物料 Behavior 的 `getDropNodes` 接线（行为与现网一致）。
   - `sources/index.ts` 导出 `designerComponents`（map）、`designerResources`（分组数组）、必要时 `sources` 统一 map；保持 `ComponentTreeWidget components={designerComponents}` 与 `ResourceListWidget sources={designerResources}` 现有消费契约。
3. **forms 层**：迁移/编写 `forms/components/index.ts`（合并 `@formvk/antd` 的 `fieldComponents/voidComponents/arrayComponents` 与一个 `BusinessTextField` 范例）、`forms/hooks/index.ts`（`useFormPreset` 范例）、`forms/shared/index.ts`、`forms/index.ts` barrel。
4. **containers/designer**：`git mv src/DesignerEditor.tsx src/containers/designer/DesignerContainer.tsx` 并改名为 `DesignerContainer`；把对旧 settings/setters 包的 import 切到 `@formvk/designer-settings`（SettingsForm + 三类 setter 现在同包导出）；插件改为 `import { antdDesignerPlugins } from '@formvk/designer-plugins'` 与 `@/designer/plugins` 的 businessPlugins 合并；保留 `<Designer messages={engine.registry.i18n.locales}>`、Engine 创建时的 locale 注册（改为只注册 `settingsLocales` 与 sources 物料 locale 的聚合；若物料 locale 已挂 behavior.designerLocales，则物料标题走 `node.getMessage`，全局仅保留 settings 文案注册）。
5. **designer/widgets**：迁移 Toolbar/JsonView/Preview/runtime 到 `src/designer/widgets/` 并加 barrel；修正 transformer import 为包名（走 vite alias）。
6. **designer/plugins**：旧 `plugins.tsx` 业务部分迁入 `src/designer/plugins/businessPlugins.tsx` + barrel。
7. **入口与样式**：`src/main.tsx` 渲染 `App.tsx → DesignerContainer`（保持无 StrictMode 注释）；`src/styles/global.css` 合并旧 `styles.css` 宿主布局与 `playground.css`；删除已迁移的旧扁平文件（DesignerEditor/Toolbar/JsonView/Preview/runtime/defaults/plugins/styles.css 在确认引用迁移后用 `git rm`）。
8. **依赖切换**：`playground/package.json` 增加 `@formvk/designer-settings`、`@formvk/designer-plugins`（`workspace:*`）；sources 成为 playground 内部源码后移除对 `@formvk/designable-antd` 的依赖与对应 vite alias；`@formvk/designable-antd-settings`、`@formvk/designable-antd-formvk-setters` 在 import 全部切走后从 playground dependencies 移除（**包目录保留在 packages/ 不删**）；transformer 保留 link/alias。
9. **vite 别名**：新增 `@playground/* → src/*`（可选，便于分层引用）；settings/plugins 开发期 alias 到各自 `src/index.ts`（HMR，沿用旧 designer 包 alias 策略），transformer alias 路径更新为 `../designable/packages/formvk-transformer/src/index.ts`（Phase 1 已修正）。
10. **门禁 G5**：`pnpm install`；`pnpm --filter @formvk/designer-playground typecheck` 与 `build` 通过；后台 dev 5180 启动。

### Phase 6 · 全量真实 CDP 回归（承接上一轮未完成项）

> 用 integrated_code_mode 的 Exec 调 browser_*；浏览器辅助器 `window.__getEngine` 可在页面运行时重装（fiber 查找，仅测试期注入，不写源码）；每步用真实点击/fill/drag，禁止合成 DragEvent。

1. **基础链路**：页面加载无 fatal；选中各分组代表节点（Input/Select/RadioGroup/CheckboxGroup/Slider/Rate/DatePicker/Cascader/TreeSelect/FormGrid/Space/ArrayItems/ArrayTable）右侧 5 分组渲染不崩。
2. **物料拖拽**：从左侧物料面板真实拖拽“动态列表/表格列表”到画布（沿用上一轮已验证的 sourceRef→落点坐标方法），断言生成 ArrayItems/ArrayTable 子树（Object 模板 + Addition/Column/Operations）。
3. **数组运行时增删（补齐 a1/a2）**：设计画布的 OperationPreview 是静态占位；切到 **Preview**，在运行态 `@formvk/antd` ArrayItems/ArrayTable 上真实点击“新增成员/新增一行”、行删除/上移/下移，断言运行时表单值与 UI 行数变化。
4. **ReactionsSetter（补齐 a3）**：选中字段 → 配置响应器 → 添加一条“显示/隐藏”依赖规则（来源字段/属性/变量名/类型）→ 在 Monaco 或预设表达式填入合法表达式 → 确定；断言 `node.props.reactions` 写入且 Modal 关闭；重开 Modal 数据持久；再测取消不写。
5. **JSON 导入（补齐 a4）**：在 `/tmp` 写一个 FormVK 形态 JSON（`{form,schema}` 或设计器树），点击工具栏“导入”，对隐藏的 `<input type=file>` 用 `browser_upload_file`（若快照无 ref，先用 evaluate 给 input 去 hidden/加 data-trae-ref 或直接用工具的 element/ref 描述），上传后断言画布树/节点更新与导出 JSON 一致。
6. **撤销/重做粒度（补齐 a5，以真实按钮为准）**：对一次标题编辑（300ms 防抖写回）与一次拖拽落盘，分别点击工具栏 undo/redo 按钮（不用 Meta+Z，避免输入框聚焦时 CDP 编辑命令失败），用 engine 只读断言 `tree.children` 与 `node.props.title` 的回退/前进；记录快照粒度（1000ms snapshot + mutation 合并）。
7. **导出往返**：JSON 视图导出无 `x-` 键；导出文件可经步骤 5 导回还原。
8. **控制台基线**：收集 console error，已知可接受项：antd v6 废弃 warning（`overlayInnerStyle`/Tooltip）、`value=null` 受控警告、Tree key spread warning、偶发 beta 框架 `Cannot update a component ... ReactiveField` 开发态并发提示（上轮 11 次拖拽仅 2 次、不复现于单拖）；新增的确定性 error 需修复。
9. **门禁 G6**：`pnpm -r typecheck`、`pnpm -r lint`（0 error，warning 记录）、`pnpm -r build` 全绿；`pnpm install --frozen-lockfile` 通过；designable 仓 transformer `pnpm --filter @formvk/designable-formvk-transformer test` 保持 7/7。

### Phase 7 · 收尾与后续删除提案（不在本计划内删除旧包）

1. 更新根 `README.md`/docs 快速开始：`pnpm install && pnpm designer` → 打开 5180（即顶层 playground）；说明 packages/settings、packages/plugins 与 playground 分层。
2. 根 `package.json` 脚本复核：`designer`/`designer:playground` 指向新 playground；`designer:build` 可在后续切换为新 settings/plugins 构建（本阶段保留旧脚本不动，避免破坏发布流水线）。
3. 在本计划文档追加「实施结果」小节：实际迁移文件数、cssinjs 替换 less 数、tree-shake 验证证据、CDP 回归记录、遗留 warning。
4. **另起一个需用户显式批准的删除任务**：CDP 验收通过后，删除 `packages/designer`、`packages/designable-antd-settings`、`packages/designable-antd-formvk-setters` 与 `packages/designer-app` 空壳（此时内容已迁入 playground/settings/plugins），并清理根脚本/lock；本计划执行中**不主动删除这些目录**。

## 四、文件与模块改动清单（高层）

- **新增**：`packages/settings/**`（约 60-80 文件，含迁移）、`packages/plugins/**`（约 15-25 文件）、`playground/**`（由 designer-app 迁移 + 分层重组，约 25-40 文件移动/改名 + 约 30 个 sources 三件套目录）。
- **修改**：`pnpm-workspace.yaml`、根 `package.json`、`pnpm-lock.yaml`（install 自动）、`playground/vite.config.ts`、`playground/package.json`、`playground/tsconfig.json`、`.gitignore`（playground/dist）。
- **移动（git mv 保留历史）**：`packages/designer-app → playground`；旧 settings/setters 控件 → `packages/settings/src/components/**`；`packages/designer/src/materials|schemas|locales` → `playground/src/sources/**`。
- **不改动**：`packages/components`（`@formvk/antd` 运行时）、跨仓 `/Users/bytedance/Desktop/formvk/designable/packages/formvk-transformer`、platform 参考仓、只读蓝本 `designable/designable/**`。

## 五、依赖与注意事项

- workspace 目前仅 `packages/*`，必须显式把顶层 `playground` 加入 `pnpm-workspace.yaml`；它是 private 应用，不发布。
- `@ant-design/cssinjs` 直接 import 需在 settings/plugins 显式声明 `2.1.2` 并 install；不使用未经验证的 createStyles 导入（该版本无此导出），用包内 helper 封装。
- 保持 **React 19 + antd 6.7** 兼容：控件中避免 antd v5 已移除 API；`bodyStyle/destroyOnClose` 等历史迁移点沿用前几轮已做的 `styles.body/destroyOnHidden` 改法。
- 保持 **无 StrictMode**（main.tsx 注释中的 core beta.20 heart cleanup 问题仍有效）。
- vite alias 相对层级在目录移动后变化（Phase 1 已给出新路径）；transformer 继续消费 designable 仓 `src`（跨仓兄弟目录 `../designable`）。
- settings/plugins 开发期可 alias 到 `src/index.ts` 获得 HMR；其包产物（dist + d.ts）供其它消费方与 build 门禁验证。
- 浏览器 viewId 会随会话变化，执行时以 `browser_tabs list` 为准；后台 dev command 用 Shell `run_in_background` 启动并记录 id，避免重复启动。
- 不主动 git commit；所有移动优先 `git mv`，删除旧文件前确认引用已切换。

## 六、验证总表

1. 静态：每个 Phase 对应包 `typecheck`/`lint`/`build`；最终 `pnpm -r typecheck && pnpm -r lint && pnpm -r build` 全绿；`pnpm install --frozen-lockfile`。
2. 单测：transformer 7/7 不回归；settings/plugins 若新增纯函数 helper（createStyles 除外）补最小 vitest（仓库根已配 vitest）。
3. 工程性：settings 产物无 CSS 文件；plugins 子路径 tree-shake 有构建证据；两包 `exports` 子路径可解析。
4. 浏览器 CDP（5180）：Phase 6 清单 1-9 全过，含数组运行时增删、Reactions 提交持久、JSON 导入、真实按钮撤销/重做、导出无 `x-`。
5. 迁移保真：CDP 回归通过前旧包不删；G1 先证明平移后旧链路可用，降低大重构回滚成本。

## 七、风险与对策

| 风险                                                         | 影响 | 对策                                                                                                                  |
| ------------------------------------------------------------ | ---- | --------------------------------------------------------------------------------------------------------------------- |
| 一次性迁移文件量大，中途 dev/typecheck 长时间红              | 高   | Phase 1 先平移恢复可运行；Phase 3/4/5 分包包门禁；移动用 git mv + 仅批量改 import，每阶段可独立提交点（不代提交）     |
| less→cssinjs 视觉回归（16 个样式文件、复杂样式 setter）      | 中   | 保留 token 映射表；先迁一个简单控件（ColorInput）与一个复杂控件（BoxStyleSetter）做视觉对照，再批量；CDP 截图前后对比 |
| `@ant-design/cssinjs` v2 API 与熟悉的 createStyles 不同      | 中   | 已核实导出面；包内封 createStyles helper，统一 useToken+useStyleRegister；G2 最小组件验证                             |
| plugins 参考实现依赖新版 designable 槽位/组件，beta.1 缺 API | 中   | 只移植 beta.1 d.ts 存在的契约（已核实 slots 9 项与 IDesignerPlugin）；screen-tools 等不兼容项降级/跳过并在总结列明    |
| playground 直接移动导致 vite alias/transformer 相对路径错误  | 中   | Phase 1 专门修正并 G1 冒烟；alias 统一用从包根出发的显式相对路径                                                      |
| sources 迁移丢失已验证的唯一命名/array 模板行为              | 中   | uniqueNames 逻辑原样迁移并保留注释；Phase 6 用 ArrayItems/ArrayTable 拖拽 + JSON 导出断言 name 唯一                   |
| 旧包与新包双轨期间依赖冗余/误删                              | 低   | 旧包全程保留；playground 切换 import 与依赖分开两步；删除旧包另起审批                                                 |
| 浏览器自动化坐标/隐藏 file input 抖动                        | 低   | 沿用真实 CDP 点击；上传前 evaluate 解除 hidden；坐标每次实时取 getBoundingClientRect                                  |

## 八、本次明确不做

- 不删除 `packages/designer`、`packages/designable-antd-settings`、`packages/designable-antd-formvk-setters`、旧 `packages/designer-app` 目录（验收后另批）。
- 不改动 `packages/components`（`@formvk/antd` 运行时）与跨仓 transformer 源码、platform 参考仓、pind 只读蓝本。
- 不把 platform 的业务模型/services/PGlite 等搬进 playground；`forms/` 只做与设计器示例相关的最小业务组件/hook 范例。
- 不主动 git commit / push。
