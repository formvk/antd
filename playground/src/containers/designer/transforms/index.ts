/**
 * 设计器树 <-> FormVK Schema 转换（内聚在 playground 内）。
 * 结构参考 designable/formily/transformer，对齐 pindjs 节点模型：
 * 字段节点 componentName 为 Field、真实组件名在 props.component；
 * 容器节点 componentName 即组件名；导出时统一写入 schema.component，节点 props 即 schema 片段（无 x- 前缀）。
 */
export { FORM_ROOT_NAME, STRUCTURAL_COMPONENT_NAMES, nodeToSchema, transformToSchema } from './toSchema'
export { schemaToNode, transformToTreeNode } from './toTree'
export { normalizeImportedJson } from './importJson'
export type { AnyRecord, IFormDesignerPayload, IMinimalNode, NormalizedImportResult } from './types'
