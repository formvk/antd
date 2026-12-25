import type { ITreeNode } from '@formvk/designable-core'
import type { ISchema } from '@formvk/schema'

/** 设计器树与 FormVK Schema 双向转换的数据结构。 */
export type AnyRecord = Record<string, any>

/** 设计器树节点最小结构（ITreeNode 类型里 id 可选，实际 TreeNode 运行时必然有 id）。 */
export interface IMinimalNode {
  id?: string
  componentName: string
  props: AnyRecord
  children?: IMinimalNode[]
}

/** FormVK 表单载荷：{ form, schema }，可直接交给 @formvk/antd 的 SchemaForm。 */
export interface IFormDesignerPayload {
  form: Record<string, unknown>
  schema: ISchema
}

/** normalizeImportedJson 的结果：带 { form, schema } 的载荷，或已归一化的设计器树。 */
export type NormalizedImportResult =
  | { kind: 'payload'; payload: IFormDesignerPayload }
  | { kind: 'tree'; tree: ITreeNode }
