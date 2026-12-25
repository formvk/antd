import { reportError } from '@formvk/designable-core'
import type { WorkbenchTypes } from '@formvk/designable-core'
import { DESIGNER_SLOTS, observer, useText, useWorkbench } from '@formvk/designable-react'
import type { IDesignerPlugin } from '@formvk/designable-react'
import { Icon } from '@formvk/designable-react-icons'
import { Segmented } from 'antd'

/**
 * 视图切换插件：往 toolbar.left 注册 设计 / 预览 / JSON / 代码 的 Segmented，
 * 直接驱动 workbench.type。仅当宿主渲染了对应 Workbench 视图类型时使用；
 * 自定义预览 / JSON 抽屉的宿主（如顶层 playground）可不接入本插件。
 */

const VIEW_ICONS: Record<string, 'code' | 'preview' | 'outline' | 'node'> = {
  DESIGNABLE: 'node',
  PREVIEW: 'preview',
  JSONTREE: 'outline',
  MARKUP: 'code',
}

const ViewTools = observer(() => {
  const workbench = useWorkbench()
  const type = workbench.type
  const t = useText()

  const labelOf = (value: WorkbenchTypes) => {
    if (value === 'DESIGNABLE') return t('view.design', 'Design')
    if (value === 'PREVIEW') return t('view.preview', 'Preview')
    if (value === 'JSONTREE') return t('view.json', 'JSON')
    return t('view.code', 'Code')
  }

  return (
    <Segmented
      size="small"
      value={type}
      options={(['DESIGNABLE', 'PREVIEW', 'JSONTREE', 'MARKUP'] as WorkbenchTypes[]).map(value => ({
        value,
        label: (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Icon name={VIEW_ICONS[value] || 'node'} size={13} />
            {labelOf(value)}
          </span>
        ),
      }))}
      onChange={value => {
        void workbench.setWorkbenchType(value as WorkbenchTypes).catch(reportError)
      }}
    />
  )
})

export const viewToolsPlugin: IDesignerPlugin = {
  name: 'formvk-designer.view-tools',
  setup(ctx) {
    ctx.slots.register(DESIGNER_SLOTS.toolbarLeft, {
      id: 'formvk-designer.view-tools',
      component: ViewTools,
    })
  },
}

export default viewToolsPlugin
