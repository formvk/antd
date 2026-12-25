import type { IDesignerPlugin } from '@formvk/designable-react'

import { auxToolsPlugin } from '../plugins/aux-tools'
import { canvasEmptyPlugin } from '../plugins/canvas-empty'

/** 最小预设：选中面包屑 + 悬浮复制/删除 + 画布空态。 */
export const minimalDesignerPlugins: IDesignerPlugin[] = [auxToolsPlugin, canvasEmptyPlugin]

export default minimalDesignerPlugins
