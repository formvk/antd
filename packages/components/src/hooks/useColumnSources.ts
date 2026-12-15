import type { FieldDisplayTypes, GeneralField } from '@formvk/core'
import { useField } from '@formvk/react'
import type { Schema } from '@formvk/schema'
import { isArr } from '@formvk/shared'
import type { ColumnProps, ColumnsType } from 'antd/es/table'

import { isColumnComponent, isOperationsComponent } from '../shared'

export interface ObservableColumnSource {
  field?: GeneralField
  columnProps: ColumnProps<any>
  schema: Schema
  display?: FieldDisplayTypes
  name: string
}

/** 表格列的 render 类型，ArrayTable 用它渲染可编辑单元格 */
export type ColumnRender = ColumnProps<any>['render']

/**
 * 解析 schema 中的 Column / Operations / Addition 组件，生成表格列数据源。
 *
 * ArrayTable 与 SelectTable 共用：两者只在「哪些组件算列」上不同，
 * 通过 `match` 注入判定函数（默认仅收集 Column）。
 */
export const useColumnSources = (
  schemaItems: Schema['items'] | Schema | undefined,
  match: (schema: Schema) => boolean = isColumnComponent
): ObservableColumnSource[] => {
  const arrayField = useField()
  const parseSources = (columnSchema: Schema, propertyKey?: string | number): ObservableColumnSource[] => {
    if (match(columnSchema)) {
      const schemaProps = columnSchema.get('componentProps') || {}
      const name = schemaProps.dataIndex || columnSchema['name'] || propertyKey
      if (!name) return []
      const field = arrayField?.query(arrayField.address.concat(String(name))).take()
      const columnName = String(name)
      const columnProps = (field?.component as any[] | undefined)?.[1] || schemaProps
      const display = field?.display || columnSchema.get('display')
      return [
        {
          name: columnName,
          display,
          field,
          schema: columnSchema,
          columnProps: {
            ...columnProps,
            title: columnProps.title || field?.title || columnSchema.get('title'),
          },
        },
      ]
    } else if (columnSchema.properties) {
      return columnSchema.mapProperties((propertySchema, key) => parseSources(propertySchema, key)).flat()
    }
    return []
  }

  if (!arrayField) return []
  const items = isArr(schemaItems) ? schemaItems : schemaItems ? [schemaItems] : []
  return items.flatMap(itemSchema => parseSources(itemSchema))
}

/**
 * 由列数据源生成 antd Table 的 columns。
 * `getRender` 可按列注入自定义 render（ArrayTable 用它把单元格渲染成可编辑字段）。
 */
export const buildTableColumns = (
  sources: ObservableColumnSource[],
  getRender?: (source: ObservableColumnSource) => ColumnRender
): ColumnsType<any> =>
  sources.reduce<ColumnsType<any>>((buf, source) => {
    const { name, columnProps, schema, display } = source
    // SSR 首帧字段尚未挂载时 display 为 undefined，内核默认 display 即 visible，
    // 此处不能把 undefined 误判为隐藏，否则列会在首帧被过滤掉
    if (display && display !== 'visible') return buf
    if (!isColumnComponent(schema) && !isOperationsComponent(schema)) return buf
    const render = getRender?.(source)
    return buf.concat({
      ...columnProps,
      key: name,
      dataIndex: name,
      ...(render ? { render } : {}),
    })
  }, [])
