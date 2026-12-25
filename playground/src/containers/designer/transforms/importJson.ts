import type { ITreeNode } from '@formvk/designable-core'
import type { ISchema } from '@formvk/schema'

import type { AnyRecord, NormalizedImportResult } from './types'

/** 导入 JSON 归一化：接受设计器树、{ form, schema } 载荷或裸 FormVK schema。 */
export const normalizeImportedJson = (parsed: unknown): NormalizedImportResult => {
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('JSON 根节点必须是对象')
  }
  const value = parsed as AnyRecord

  // 设计器树
  if (typeof value.componentName === 'string' && value.componentName) {
    return { kind: 'tree', tree: value as ITreeNode }
  }

  // { form, schema } 结构
  if (value.schema && typeof value.schema === 'object') {
    return {
      kind: 'payload',
      payload: {
        form: (value.form as Record<string, unknown>) ?? {},
        schema: value.schema as ISchema,
      },
    }
  }

  // 裸 FormVK schema
  if (value.type || value.properties || value.component) {
    return { kind: 'payload', payload: { form: {}, schema: value as ISchema } }
  }

  throw new Error('无法识别的 JSON：需要 FormVK schema 或设计器树')
}
