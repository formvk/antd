import { CopyOutlined, DeleteOutlined } from '@ant-design/icons'
import { TreeNode, reportError } from '@formvk/designable-core'
import { DESIGNER_SLOTS, NodeTitleWidget, usePrefix, useSelection, useText } from '@formvk/designable-react'
import type { IDesignerPlugin, IRenderAuxActionsProps, IRenderAuxSelectorProps } from '@formvk/designable-react'
import { Icon } from '@formvk/designable-react-icons'
import { Button, Dropdown, Tooltip } from 'antd'

/**
 * 通用辅助工具插件：
 * - aux.selector：画布选中节点的面包屑（含父级快速切换）
 * - aux.actions：悬浮工具条上的复制 / 删除
 *
 * 从 playground 旧 src/plugins.tsx 迁入，保持已 CDP 验证的行为。
 * 样式复用 @formvk/designable-react 自带的 dr-aux-* 样式表，因此这里不额外产 CSS。
 */

const AuxSelector = (props: IRenderAuxSelectorProps) => {
  const { node } = props
  const prefix = usePrefix('aux-selector')
  const selection = useSelection()
  const parents = node.getParents().slice(0, 4)

  const trigger = (
    <button type="button" className={`${prefix}-title`}>
      {node === node.root ? <Icon name="outline" size={13} /> : <Icon name="node" size={13} />}
      <span className={`${prefix}-label`}>
        <NodeTitleWidget node={node} />
      </span>
      {parents.length ? <Icon name="chevron-down" size={11} className={`${prefix}-arrow`} /> : null}
    </button>
  )

  if (!parents.length) return trigger

  return (
    <Dropdown
      trigger={['click']}
      placement="bottomLeft"
      menu={{
        items: parents.map(parent => ({
          key: parent.id,
          label: <NodeTitleWidget node={parent} />,
        })),
        onClick: ({ key }) => selection?.select(key),
      }}
    >
      {trigger}
    </Dropdown>
  )
}

const AuxActions = (props: IRenderAuxActionsProps) => {
  const { node, canClone, canDelete } = props
  const t = useText()
  return (
    <>
      {canClone ? (
        <Tooltip title={t('icons.copy', '复制')}>
          <Button
            type="text"
            size="small"
            icon={<CopyOutlined />}
            onClick={() => {
              void TreeNode.clone([node]).catch(reportError)
            }}
          />
        </Tooltip>
      ) : null}
      {canDelete ? (
        <Tooltip title={t('icons.delete', '删除')}>
          <Button
            type="text"
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => {
              void TreeNode.remove([node]).catch(reportError)
            }}
          />
        </Tooltip>
      ) : null}
    </>
  )
}

export const auxToolsPlugin: IDesignerPlugin = {
  name: 'formvk-designer.aux-tools',
  setup(ctx) {
    ctx.slots.register(DESIGNER_SLOTS.auxSelector, {
      id: 'formvk-designer.aux-selector',
      component: AuxSelector,
    })
    ctx.slots.register(DESIGNER_SLOTS.auxActions, {
      id: 'formvk-designer.aux-actions',
      component: AuxActions,
    })
  },
}

export default auxToolsPlugin
