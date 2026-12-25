import type { IDesignerPlugin } from '@formvk/designable-react'

/**
 * 业务自定义插件位（playground/designer/plugins）。
 *
 * 通用能力已由 @formvk/designable-antd-plugins 提供：
 * - minimalDesignerPlugins：aux 面包屑/复制删除 + 画布空态
 * - antdDesignerPlugins（full）：额外含 panels / view-tools / screen-tools
 *
 * 仅把本项目专属的品牌、埋点、定制槽位组件放在这里；当前示例无额外业务插件，
 * 保留空数组与目录约定。需要时在此实现 IDesignerPlugin 并加入数组即可，
 * DesignerContainer 会按 [toolbarPlugin, ...businessPlugins, ...minimalDesignerPlugins] 装配。
 */
export const businessPlugins: IDesignerPlugin[] = []

export default businessPlugins
