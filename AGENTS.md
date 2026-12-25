# AGENTS.md

本仓库的开发约定与规范统一维护在 [docs/DEV_RULES.md](docs/DEV_RULES.md)，**改动代码前请先阅读并遵守**。

快速入口：

- 仓库结构与包职责：`docs/DEV_RULES.md` §1
- playground 分层：`docs/DEV_RULES.md` §2
- 物料 sources 规则（一组件一文件夹、原生 Behavior/Resource/Control、FormVK 数据模型）：`docs/DEV_RULES.md` §3–§4
- transforms 转换与导入规则：`docs/DEV_RULES.md` §5
- widgets 与样式规则（一组件一文件夹、`index.tsx` + `style.less`、Less `&` 嵌套）：`docs/DEV_RULES.md` §6
- `@formvk/designable-antd-settings` 与 `@formvk/designable-antd-plugins` 规则：`docs/DEV_RULES.md` §7
- 新项目原则（不留兼容逻辑）：`docs/DEV_RULES.md` §8
- 工具链与验收门禁（typecheck/lint/build、frozen lockfile、真实 CDP 交互、不主动 commit）：`docs/DEV_RULES.md` §9
