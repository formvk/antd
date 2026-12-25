import { SchemaForm } from '@formvk/antd'
import { createForm, onFormValuesChange } from '@formvk/core'
import type { Form as CoreForm } from '@formvk/core'
import type { TreeNode } from '@formvk/designable-core'
import {
  TreeNodeProvider,
  usePrefix,
  useSelected,
  useOperation,
  useSelectedNode,
  useWorkbench,
} from '@formvk/designable-react'
import { observer } from '@formvk/react'
import { toJS } from '@formvk/reactive'
import { lazyMerge } from '@formvk/shared'
import { Empty } from 'antd'
import cls from 'classnames'
import React, { useMemo } from 'react'

import { useFormItem, useLocales, useSnapshot } from './effects'
import { SettingsFormContext } from './shared/context'
import { useSettingsFormStyle } from './styles'
import type { ISettingFormProps } from './types'

/**
 * 蓝本使用 designable-react 的 NodePathWidget 展示节点路径，
 * 当前 @formvk/designable-react@0.1.0-beta.1 未提供该组件，
 * 这里给出等价的轻量面包屑（组件名 + 节点 id）。
 */
const NodePathBar: React.FC<{ node?: TreeNode }> = ({ node }) => {
  const prefix = usePrefix('settings-form')
  if (!node) return null
  const componentName = (node.props.component as string | undefined) || node.componentName
  return (
    <div className={`${prefix}-path`}>
      <span className={`${prefix}-path-component`}>{componentName || 'Node'}</span>
      <span className={`${prefix}-path-id`}>#{node.id}</span>
    </div>
  )
}

const cloneNodeProps = (node?: TreeNode): Record<string, any> => {
  const source = (node?.props ?? {}) as Record<string, any>
  try {
    return JSON.parse(JSON.stringify(source))
  } catch {
    return { ...source }
  }
}

const isPlainObject = (value: unknown): value is Record<string, any> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)

/**
 * 设置表单中的 ObjectField 会为缺失的对象属性补 {}，
 * 写回节点前移除空对象，避免 style / decoratorProps 等空壳进入节点 props。
 */
const pruneEmptyObjects = (value: Record<string, any>): Record<string, any> => {
  const result: Record<string, any> = {}
  Object.entries(value).forEach(([key, child]) => {
    if (isPlainObject(child)) {
      const next = pruneEmptyObjects(child)
      if (Object.keys(next).length > 0) result[key] = next
      return
    }
    result[key] = child
  })
  return result
}

export const SettingsForm = observer<ISettingFormProps>(props => {
  const workbench = useWorkbench()
  const currentWorkspace = workbench?.activeWorkspace || workbench?.currentWorkspace
  const currentWorkspaceId = currentWorkspace?.id
  const operation = useOperation(currentWorkspaceId)
  const node = useSelectedNode(currentWorkspaceId)
  const selected = useSelected(currentWorkspaceId)
  const prefix = usePrefix('settings-form')
  const [hashId, cssVarCls] = useSettingsFormStyle(prefix)
  const schema = node?.designerProps?.propsSchema
  const isEmpty = !(node && node.designerProps?.propsSchema && selected.length === 1)

  const form = useMemo<CoreForm>(() => {
    return createForm({
      initialValues: node?.designerProps?.defaultProps,
      // 使用节点 props 的深拷贝作为表单值，编辑过程不直接穿透节点；
      // 变更通过下方防抖写回，避免浅合并丢失未知键。
      values: cloneNodeProps(node),
      effects(formInstance) {
        useLocales(node, token => workbench?.engine?.registry?.getDesignerMessage(token))
        useFormItem()
        useSnapshot(operation)
        props.effects?.(formInstance)

        let writeBackTimer: ReturnType<typeof setTimeout> | undefined
        onFormValuesChange(() => {
          if (!node) return
          if (writeBackTimer) clearTimeout(writeBackTimer)
          writeBackTimer = setTimeout(() => {
            const values = pruneEmptyObjects(toJS(formInstance.values) as Record<string, any>)
            // setProps 内部为 Object.assign 顶层浅合并；
            // 初始值来自全量 props 克隆，因此未被 schema 管理的键会原样保留。
            void node.setProps(values)
          }, 300)
        })
      },
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [node, schema, operation, isEmpty])

  const scope = useMemo(() => lazyMerge({ $node: node }, props.scope ?? {}), [node, props.scope])

  const render = () => {
    if (!isEmpty) {
      return (
        <div className={cls(prefix, props.className)} style={props.style} key={node.id}>
          <SettingsFormContext.Provider value={props}>
            {/*
              设置面板在 ComponentTreeWidget 的 TreeNodeProvider 之外渲染，
              但 DrawerSetter 等设置控件内部会调用 useTreeNode()；
              这里把当前选中节点通过 TreeNodeProvider 注入，缺少上下文时
              @formvk/react 的 createContextHook 会直接抛错导致整棵树卸载。
            */}
            <TreeNodeProvider value={node}>
              <SchemaForm
                form={form as any}
                schema={schema}
                components={props.components}
                scope={scope}
                colon={false}
                {...({
                  labelWidth: 120,
                  labelAlign: 'left',
                  wrapperAlign: 'right',
                  feedbackLayout: 'none',
                  tooltipLayout: 'text',
                } as any)}
              />
            </TreeNodeProvider>
          </SettingsFormContext.Provider>
        </div>
      )
    }
    return (
      <div className={cls(`${prefix}-empty`)}>
        <Empty />
      </div>
    )
  }

  return (
    <div className={cls(`${prefix}-wrapper`, hashId, cssVarCls)}>
      {!isEmpty && <NodePathBar node={node} />}
      <div className={cls(`${prefix}-content`)}>{render()}</div>
    </div>
  )
})
