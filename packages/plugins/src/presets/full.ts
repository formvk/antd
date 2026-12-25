import type { IDesignerPlugin } from '@formvk/designable-react'

import { auxToolsPlugin } from '../plugins/aux-tools'
import { canvasEmptyPlugin } from '../plugins/canvas-empty'
import { panelsPlugin } from '../plugins/panels'
import { screenToolsPlugin } from '../plugins/screen-tools'
import { viewToolsPlugin } from '../plugins/view-tools'

/**
 * 全量一键接入预设：
 * view-tools（视图切换）+ screen-tools（历史 / 视口）+ panels（复合面板槽位）
 * + aux-tools（选中面包屑 / 复制删除）+ canvas-empty（画布空态）。
 *
 * 用法：
 * ```tsx
 * import { antdDesignerPlugins } from '@formvk/designable-antd-plugins'
 * <Designer plugins={antdDesignerPlugins} />
 * ```
 * 按需接入直接从入口按命名导出引入，例如：
 * `import { auxToolsPlugin } from '@formvk/designable-antd-plugins'`
 *
 * 注意：view-tools / screen-tools 会占用 toolbar.left / toolbar.right 槽位，
 * 若宿主使用自定义工具栏（如顶层 playground），请改用 minimal 预设或自行挑选。
 */
export const antdDesignerPlugins: IDesignerPlugin[] = [
  viewToolsPlugin,
  screenToolsPlugin,
  panelsPlugin,
  auxToolsPlugin,
  canvasEmptyPlugin,
]

export { auxToolsPlugin, canvasEmptyPlugin, panelsPlugin, screenToolsPlugin, viewToolsPlugin }

export default antdDesignerPlugins
