import type { ITreeNode, TreeNode } from '@formvk/designable-core'
import { Alert, Button, Input, Space } from 'antd'
import { useState } from 'react'

import { normalizeImportedJson, transformToSchema, transformToTreeNode } from '../../transforms'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

/**
 * JSONTREE 视图：查看/编辑导出的 { form, schema } 结构，
 * 应用时走与导入相同的归一化逻辑，再通过 ViewPanel 的 onChange 重建树。
 */
export const JsonView = ({ tree, onChange }: { tree: TreeNode; onChange: (payload: ITreeNode) => void }) => {
  const [text, setText] = useState(() => JSON.stringify(transformToSchema(tree.serializeSync()), null, 2))
  const [error, setError] = useState<string>('')

  const format = () => {
    try {
      setText(JSON.stringify(JSON.parse(text), null, 2))
      setError('')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'JSON 解析失败')
    }
  }

  const apply = () => {
    try {
      const parsed: unknown = JSON.parse(text)
      const normalized = normalizeImportedJson(parsed)
      const nextTree = normalized.kind === 'tree' ? normalized.tree : transformToTreeNode(normalized.payload)
      onChange(nextTree)
      setError('')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '应用失败')
    }
  }

  return (
    <div className="df-json-view">
      <div className="df-json-toolbar">
        <Space>
          <Button size="small" type="primary" onClick={apply}>
            应用到画布
          </Button>
          <Button size="small" onClick={format}>
            格式化
          </Button>
        </Space>
        <span className="df-json-hint">支持 FormVK ISchema 或 {'{ form, schema }'} 结构</span>
      </div>
      {error ? (
        <Alert type="error" showIcon message="JSON 有误" description={error} style={{ margin: '8px 0' }} />
      ) : null}
      <Input.TextArea
        className="df-json-editor"
        value={text}
        spellCheck={false}
        onChange={event => setText(event.target.value)}
      />
    </div>
  )
}
