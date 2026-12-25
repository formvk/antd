import { CopyOutlined, DeleteOutlined, ExportOutlined, ImportOutlined } from '@ant-design/icons'
import { reportError, TreeNode } from '@formvk/designable-core'
import type { WorkbenchTypes } from '@formvk/designable-core'
import { DESIGNER_SLOTS, observer, useHistory, useSelectedNode, useTree, useWorkbench } from '@formvk/designable-react'
import type { IDesignerPlugin } from '@formvk/designable-react'
import { Icon } from '@formvk/designable-react-icons'
import { Button, Segmented, Space, Tooltip } from 'antd'
import { useRef } from 'react'

import { normalizeImportedJson, transformToSchema, transformToTreeNode } from '../../transforms'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

const VIEW_OPTIONS = [
  { value: 'DESIGNABLE', label: '设计', icon: 'node' },
  { value: 'PREVIEW', label: '预览', icon: 'preview' },
  { value: 'JSONTREE', label: 'JSON', icon: 'code' },
] as const

const Toolbar = observer(() => {
  const workbench = useWorkbench()
  const history = useHistory()
  const tree = useTree()
  const selectedNode = useSelectedNode()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const canEditNode = Boolean(selectedNode && tree && selectedNode !== tree)

  const handleExport = () => {
    if (!tree) return
    const payload = transformToSchema(tree.serializeSync())
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `formvk-schema-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.json`
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
  }

  const handleImportFile = async (file: File) => {
    if (!tree) return
    try {
      const text = await file.text()
      const parsed: unknown = JSON.parse(text)
      const normalized = normalizeImportedJson(parsed)
      const nextTree = normalized.kind === 'tree' ? normalized.tree : transformToTreeNode(normalized.payload)
      await tree.from(nextTree)
      tree.takeSnapshot()
      await workbench.setWorkbenchType('DESIGNABLE')
    } catch (error) {
      window.alert(`导入失败：${error instanceof Error ? error.message : String(error)}`)
    }
  }

  return (
    <div className="df-toolbar">
      <Segmented
        size="small"
        value={workbench.type}
        options={VIEW_OPTIONS.map(option => ({
          value: option.value,
          label: (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Icon name={option.icon} size={13} />
              {option.label}
            </span>
          ),
        }))}
        onChange={value => {
          void workbench.setWorkbenchType(value as WorkbenchTypes).catch(reportError)
        }}
      />

      <Space size={4} className="df-toolbar-group">
        <Tooltip title="撤销 (⌘Z)">
          <Button
            size="small"
            type="text"
            icon={<Icon name="undo" size={15} />}
            disabled={!history?.allowUndo}
            onClick={() => history?.undo()}
          />
        </Tooltip>
        <Tooltip title="重做 (⌘⇧Z)">
          <Button
            size="small"
            type="text"
            icon={<Icon name="redo" size={15} />}
            disabled={!history?.allowRedo}
            onClick={() => history?.redo()}
          />
        </Tooltip>
      </Space>

      <Space size={4} className="df-toolbar-group">
        <Tooltip title="复制选中节点">
          <Button
            size="small"
            type="text"
            icon={<CopyOutlined />}
            disabled={!canEditNode}
            onClick={() => {
              if (selectedNode) void TreeNode.clone([selectedNode]).catch(reportError)
            }}
          />
        </Tooltip>
        <Tooltip title="删除选中节点">
          <Button
            size="small"
            type="text"
            danger
            icon={<DeleteOutlined />}
            disabled={!canEditNode}
            onClick={() => {
              if (selectedNode) void TreeNode.remove([selectedNode]).catch(reportError)
            }}
          />
        </Tooltip>
      </Space>

      <Space size={4} className="df-toolbar-group df-toolbar-io">
        <Button size="small" icon={<ImportOutlined />} onClick={() => fileInputRef.current?.click()}>
          导入
        </Button>
        <Button size="small" type="primary" icon={<ExportOutlined />} onClick={handleExport}>
          导出
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={event => {
            const file = event.target.files?.[0]
            if (file) void handleImportFile(file)
            event.target.value = ''
          }}
        />
      </Space>
    </div>
  )
})

export const toolbarPlugin: IDesignerPlugin = {
  name: 'formvk-designer.toolbar',
  setup(ctx) {
    ctx.slots.register(DESIGNER_SLOTS.toolbarLeft, {
      id: 'formvk-designer.toolbar',
      component: Toolbar,
    })
  },
}
