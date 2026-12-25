import { DESIGNER_SLOTS } from '@formvk/designable-react'
import type { IDesignerPlugin } from '@formvk/designable-react'
import { Empty } from 'antd'

import { useCanvasEmptyStyles } from './styles'

/**
 * 画布空态插件：拖拽首个物料前的引导。
 * 文案/样式为通用版本；业务方可在 playground 的 designer/plugins 中注册同名槽位覆盖。
 */
const CanvasEmpty = () => {
  const { styles } = useCanvasEmptyStyles()
  return (
    <div className={`df-canvas-empty ${styles.root}`}>
      <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="从左侧拖入组件开始搭建表单" />
      <div className={`df-canvas-empty-hints ${styles.hints}`}>
        <span>点击选中节点，⌘/Ctrl + 点击可多选</span>
        <span>支持复制 / 删除 / 撤销 / 重做</span>
      </div>
    </div>
  )
}

export const canvasEmptyPlugin: IDesignerPlugin = {
  name: 'formvk-designer.canvas-empty',
  setup(ctx) {
    ctx.slots.register(DESIGNER_SLOTS.canvasEmpty, {
      id: 'formvk-designer.canvas-empty',
      component: CanvasEmpty,
    })
  },
}

export default canvasEmptyPlugin
