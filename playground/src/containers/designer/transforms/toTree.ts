import type { ITreeNode } from '@formvk/designable-core'
import type { ISchema } from '@formvk/schema'

import { FORM_ROOT_NAME } from './toSchema'
import type { AnyRecord, IFormDesignerPayload } from './types'

/**
 * FormVK Schema -> 设计器树（参考 designable/formily/transformer 的 transformToTreeNode，
 * 对齐 pindjs 设计器节点模型：
 * - 字段物料节点 componentName 固定为 `Field`，真实组件名写入 props.component；
 * - 容器 / 结构物料（FormGrid / ArrayItems 等）保持组件名作为 componentName；
 * - 无 component 的 object/array 回落 Object，叶子回落 Field。
 */

/** 以自身组件名作为 node.componentName 的容器 / 结构物料。 */
const CONTAINER_COMPONENT_NAMES = new Set([
  'Form',
  'FormGrid',
  'GridColumn',
  'FormLayout',
  'Space',
  'Object',
  'ArrayItems',
  'ArrayTable',
  'Column',
  'Operations',
  'Addition',
  'ArrayTableAddition',
  'Remove',
  'Copy',
  'MoveUp',
  'MoveDown',
  'Index',
  'Button',
])

let idSeed = 0
const createNodeId = (prefix = 'node'): string => {
  idSeed += 1
  return `${prefix}_${Date.now().toString(36)}_${idSeed.toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

/** FormVK schema 片段 -> 设计器节点（递归）。 */
export const schemaToNode = (schema: ISchema, key?: string): ITreeNode => {
  const source = schema as AnyRecord
  const { properties, items, component, ...rest } = source
  const props: AnyRecord = { ...rest }

  if (key && (props.name === undefined || props.name === null || `${props.name}` === '')) {
    props.name = key
  }

  const rawComponent = component ? String(component) : undefined
  const isFieldComponent = Boolean(
    rawComponent && rawComponent !== 'Field' && !CONTAINER_COMPONENT_NAMES.has(rawComponent)
  )
  const componentName = rawComponent
    ? isFieldComponent
      ? 'Field'
      : rawComponent
    : props.type === 'object' || props.type === 'array'
      ? 'Object'
      : 'Field'

  const node: ITreeNode = {
    id: createNodeId(componentName),
    componentName,
    props: isFieldComponent ? { ...props, component: rawComponent } : props,
  }

  const children: ITreeNode[] = []

  if (schema.type === 'array') {
    if (items) {
      const itemSchema: ISchema = Array.isArray(items) ? items[0] : items
      if (itemSchema) children.push(schemaToNode(itemSchema))
    }
    if (properties) {
      for (const [childKeyName, childSchema] of Object.entries(properties)) {
        children.push(schemaToNode(childSchema as ISchema, childKeyName))
      }
    }
  } else if (properties) {
    for (const [childKeyName, childSchema] of Object.entries(properties)) {
      children.push(schemaToNode(childSchema as ISchema, childKeyName))
    }
  }

  if (children.length > 0) node.children = children
  return node
}

/** { form, schema } -> 设计器树根节点 JSON（可直接 tree.from / engine.setCurrentTree）。 */
export const transformToTreeNode = (payload: IFormDesignerPayload): ITreeNode => {
  const properties = (payload.schema.properties ?? {}) as Record<string, ISchema>
  return {
    id: FORM_ROOT_NAME.toLowerCase(),
    componentName: FORM_ROOT_NAME,
    props: { ...payload.form },
    children: Object.entries(properties).map(([key, childSchema]) => schemaToNode(childSchema, key)),
  }
}
