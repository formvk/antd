import type { ISchema } from '@formvk/schema'

import type { AnyRecord, IFormDesignerPayload, IMinimalNode } from './types'

/**
 * 设计器树 -> FormVK Schema（参考 designable/formily/transformer 的 createSchema/transformToSchema 结构，
 * 对齐 pindjs 节点模型：字段节点 componentName 为 `Field`，真实组件名在 node.props.component，
 * 导出时保留为 schema.component；容器节点用 componentName 写入 schema.component）。
 *
 * 存储约定：
 * - 设计器根节点 componentName 固定为 `Form`，`props` 存放表单级配置
 *   （layout / size / labelCol / wrapperCol / colon ...），最终透传给 SchemaForm。
 * - 字段节点 componentName 固定为 `Field`，props.component 指定真实 FormVK 组件名
 *   （Input / Select / TextArea ...），其余 props 为 schema 片段
 *   （type / name / title / required / componentProps / decorator / enum ...）。
 * - 容器 / 结构节点（FormGrid / ArrayItems / ArrayTable / Addition / Column ...）
 *   componentName 即组件名，导出写入 schema.component。
 * - 结构性兜底节点 `Object`（无 component 的 object/array 模板）与无 component 的 `Field`
 *   不会写入 schema.component。
 * - 普通容器（object / void 布局）的子节点转换为 `schema.properties`。
 * - array 节点的第一个子节点约定为数组元素模板（Object），转换为 `schema.items`；
 *   其余直接子节点（如 Addition）进入 `schema.properties`。
 */

export const FORM_ROOT_NAME = 'Form'
/** 不对应真实 FormVK 组件的结构性 componentName。 */
export const STRUCTURAL_COMPONENT_NAMES = new Set(['Form', 'Object', 'Field'])

const cleanProps = (props: AnyRecord): AnyRecord => ({ ...props })

/** 子节点在 schema.properties 中的键：优先 name，缺省用节点 id（天然唯一）。 */
const childKey = (node: IMinimalNode): string => {
  const name = node.props.name
  if (name !== undefined && name !== null && `${name}`.trim() !== '') return `${name}`
  return node.id!
}

/** 设计器节点 -> FormVK schema 片段（递归）。 */
export const nodeToSchema = (node: IMinimalNode): ISchema => {
  const schema = cleanProps(node.props) as ISchema

  if (!STRUCTURAL_COMPONENT_NAMES.has(node.componentName)) {
    schema.component = node.componentName
  }

  const children = node.children ?? []

  if (children.length > 0) {
    if (schema.type === 'array') {
      const [itemNode, ...rest] = children
      if (itemNode) {
        schema.items = nodeToSchema(itemNode)
      }
      if (rest.length > 0) {
        const properties: Record<string, ISchema> = {}
        for (const child of rest) {
          properties[childKey(child)] = nodeToSchema(child)
        }
        schema.properties = properties
      }
    } else {
      const properties: Record<string, ISchema> = {}
      for (const child of children) {
        properties[childKey(child)] = nodeToSchema(child)
      }
      schema.properties = properties
    }
  }

  return schema
}

/** 设计器整棵树 -> { form, schema }。 */
export const transformToSchema = (root: IMinimalNode): IFormDesignerPayload => {
  const form = cleanProps(root.props)
  const schema: ISchema = { type: 'object', properties: {} }
  for (const child of root.children ?? []) {
    ;(schema.properties as Record<string, ISchema>)[childKey(child)] = nodeToSchema(child)
  }
  return { form, schema }
}
