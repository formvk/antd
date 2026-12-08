import type { TableModel } from '@formvk/models'
import { createContextHook, TableProvider, useTable } from '@formvk/react'
import { isValid } from '@formvk/shared'
import { useMemo } from 'react'
import type { ReactNode } from 'react'

import type { ColumnRenderProps, RenderProps } from '../containers/renders/types'

export interface TableRenderContextValue<Model extends TableModel = TableModel> {
  /** 表格模型，渲染器通过它访问弹窗、删除等能力 */
  table: Model
  /** 单元格空值占位符 */
  placeholder?: ReactNode
  /** 表达式作用域，会合并进渲染器参数 */
  scope?: Record<string, unknown>
}

interface TableRenderOptions {
  placeholder?: ReactNode
  scope?: Record<string, unknown>
}

/** 渲染选项上下文：表格模型由内核 TableProvider 注入，这里只承载占位符与表达式作用域 */
const [TableRenderOptionsProvider, useTableRenderOptions] = createContextHook<TableRenderOptions>('TableRenderOptions')

export interface TableRenderProviderProps<Model extends TableModel = TableModel> {
  /** 表格模型与渲染选项 */
  value: TableRenderContextValue<Model>
  children?: ReactNode
}

/** 同时注入表格模型与渲染选项，表格模型委托内核 TableProvider 管理 */
export const TableRenderProvider = <Model extends TableModel = TableModel>(props: TableRenderProviderProps<Model>) => {
  const { value, children } = props
  const options = useMemo(
    () => ({ placeholder: value.placeholder, scope: value.scope }),
    [value.placeholder, value.scope]
  )
  return (
    <TableProvider value={value.table}>
      <TableRenderOptionsProvider value={options}>{children}</TableRenderOptionsProvider>
    </TableProvider>
  )
}

export interface TableModelProviderProps<Model extends TableModel = TableModel> {
  /** 表格模型 */
  value: Model
  /** 单元格空值占位符 */
  placeholder?: ReactNode
  /** 表达式作用域 */
  scope?: Record<string, unknown>
  children?: ReactNode
}

/** 只注入表格模型的轻量 Provider，适合用 widgets 自行组合搜索、表格与弹窗 */
export const TableModelProvider = <Model extends TableModel = TableModel>(props: TableModelProviderProps<Model>) => {
  const { value, placeholder, scope, children } = props
  const options = useMemo(() => ({ placeholder, scope }), [placeholder, scope])
  return (
    <TableProvider value={value}>
      <TableRenderOptionsProvider value={options}>{children}</TableRenderOptionsProvider>
    </TableProvider>
  )
}

/** 合并上下文 scope、组件 scope 与模型状态，作为表达式作用域 */
export function useTableScope(scope?: Record<string, unknown>) {
  const { table, scope: contextScope } = useTableRenderContext()
  return useMemo(
    () => ({ ...contextScope, ...scope, $table: table, $state: table.state }),
    [contextScope, scope, table]
  )
}

export function useTableRenderContext<Model extends TableModel = TableModel>(): TableRenderContextValue<Model> {
  const table = useTable<Model>(true)
  const options = useTableRenderOptions(true)
  const context = useMemo(() => (table ? { table, ...options } : null), [table, options])
  if (!context) {
    throw new Error('表格渲染器缺少上下文：请使用 CrudTable，或在自定义表格外层包裹 TableRenderProvider')
  }
  return context
}

export function useTableModel<Model extends TableModel = TableModel>() {
  return useTable<Model>()
}

/** 渲染器占位符：优先使用参数，其次上下文，最后回退到 `--` */
export function useTablePlaceholder(value?: ReactNode) {
  const { placeholder } = useTableRenderContext()
  const fallback = placeholder ?? '--'
  return isValid(value) && value !== '' ? value : fallback
}

/** 合并表达式作用域与单元格上下文，作为渲染器的完整入参 */
export function useTableRenderProps<
  Model extends TableModel = TableModel,
  Scope extends object = { [key: string]: any },
  Record extends object = Model['records'][number],
>(props: ColumnRenderProps<Record>): RenderProps<Model, Scope, any, Record> {
  const { table, scope } = useTableRenderContext<Model>()
  const { text, record, index } = props

  return useMemo(
    () =>
      ({
        ...(scope as Scope),
        text,
        record,
        index,
        table,
        $state: table.state,
      }) as RenderProps<Model, Scope, any, Record>,
    [scope, text, record, index, table]
  )
}
