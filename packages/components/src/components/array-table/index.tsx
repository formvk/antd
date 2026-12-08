import type { ArrayField, FieldDisplayTypes, GeneralField } from '@formvk/core'
import { createContextHook, RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { Schema } from '@formvk/schema'
import { isArr, isBool, isFn } from '@formvk/shared'
import { Badge, Pagination, Select, Space, Table } from 'antd'
import type { SizeType } from 'antd/es/config-provider/SizeContext'
import type { PaginationProps } from 'antd/es/pagination'
import type { SelectProps } from 'antd/es/select'
import type { ColumnProps, ColumnsType } from 'antd/es/table'
import type { TableProps } from 'antd/es/table'
import cls from 'classnames'
import { createElement, useCallback, useMemo, useState } from 'react'
import type { HTMLAttributes, ReactElement, ReactNode } from 'react'

import { usePrefixCls } from '../../hooks'
import { isComponentOf, SortableElement, SortableItems, SortableRoot } from '../../shared'
import { Addition, ArrayBase, ArrayBaseItem, useArray } from '../array-base'
import type { IAdditionProps, IArrayBaseProps } from '../array-base'
import { useStyle } from './style'

interface ObservableColumnSource {
  field?: GeneralField
  columnProps: ColumnProps<any>
  schema: Schema
  display?: FieldDisplayTypes
  name: string
}
interface IArrayTablePaginationProps extends PaginationProps {
  dataSource?: any[]
  showPagination: boolean
  children?: (
    dataSource: any[],
    pagination: ReactNode,
    options: {
      startIndex: number
    }
  ) => ReactElement
}

interface IStatusSelectProps extends SelectProps<any> {
  pageSize?: number
}

interface PaginationAction {
  current?: number
  totalPage?: number
  pageSize?: number
  startIndex?: number
  showPagination?: boolean
  changePage?: (page: number) => void
}

const SortableRow = SortableElement(props => <tr {...props} />)

const [TableBodyRefProvider, useTableBodyRefContext] =
  createContextHook<(node: HTMLTableSectionElement | null) => void>('ArrayTableBodyRef')

const isColumnComponent = (schema: Schema) => {
  return isComponentOf(schema.component, 'Column')
}

const isOperationsComponent = (schema: Schema) => {
  return isComponentOf(schema.component, 'Operations')
}

const isAdditionComponent = (schema: Schema) => {
  return isComponentOf(schema.component, 'Addition')
}

const useArrayTableSources = () => {
  const arrayField = useField()
  const schema = useFieldSchema()
  const parseSources = (columnSchema: Schema, propertyKey?: string | number): ObservableColumnSource[] => {
    if (isColumnComponent(columnSchema) || isOperationsComponent(columnSchema) || isAdditionComponent(columnSchema)) {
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

  const parseArrayItems = (schemaItems: Schema['items']) => {
    if (!schemaItems) return []
    const sources: ObservableColumnSource[] = []
    const items = isArr(schemaItems) ? schemaItems : [schemaItems]
    return items.reduce((columns, itemSchema) => {
      const item = parseSources(itemSchema)
      if (item) {
        return columns.concat(item)
      }
      return columns
    }, sources)
  }

  if (!schema) throw new Error('can not found schema object')

  return parseArrayItems(schema.items)
}
const indexKey = '__DO_NOT_USE_THIS_PROPERTY_index__'
const useArrayTableColumns = (
  _dataSource: any[],
  field: ArrayField | undefined,
  sources: ObservableColumnSource[]
): ColumnsType<any> => {
  return sources.reduce<ColumnsType<any>>((buf, { name, columnProps, schema, display }) => {
    // SSR 首帧字段尚未挂载时 display 为 undefined，内核默认 display 即 visible，
    // 此处不能把 undefined 误判为隐藏，否则列会在首帧被过滤掉
    if (display && display !== 'visible') return buf
    if (!isColumnComponent(schema)) return buf
    return buf.concat({
      ...columnProps,
      key: name,
      dataIndex: name,
      render: (_value: any, record: any) => {
        const index = record[indexKey]

        const children = (
          <ArrayBaseItem index={index} record={() => field?.value?.[index]}>
            <RecursionField schema={schema} name={index} onlyRenderProperties />
          </ArrayBaseItem>
        )

        return index > -1 ? children : null
      },
    })
  }, [])
}

const useAddition = () => {
  const schema = useFieldSchema()
  return schema?.reduceProperties((addition, propertySchema, key) => {
    if (isAdditionComponent(propertySchema)) {
      return <RecursionField schema={propertySchema} name={key} />
    }
    return addition
  }, null)
}

const StatusSelect: ReactFC<IStatusSelectProps> = observer(
  props => {
    const field = useField<ArrayField>()
    const prefixCls = usePrefixCls('formvk-array-table')
    const [hashId, cssVarCls] = useStyle(prefixCls)
    if (!field) return null
    const errors = field.errors
    const parseIndex = (address?: string) => {
      return Number(address?.slice(address.indexOf(field.address.toString())).match(/(\d+)/)?.[1])
    }
    const options = props.options?.map(({ label, value }) => {
      const val = Number(value)
      const hasError = errors.some(({ address }) => {
        const currentIndex = parseIndex(address)
        const startIndex = props.pageSize ? (val - 1) * props.pageSize : 0
        const endIndex = props.pageSize ? val * props.pageSize - 1 : (props.options?.length || 0) - 1
        return currentIndex >= startIndex && currentIndex <= endIndex
      })
      return {
        label: hasError ? <Badge dot>{label}</Badge> : label,
        value,
      }
    })

    const width = String(options?.length).length * 15

    return (
      <Select
        value={props.value}
        onChange={props.onChange}
        options={options}
        virtual
        style={{
          width: width < 60 ? 60 : width,
        }}
        className={cls(`${prefixCls}-status-select`, hashId, cssVarCls, {
          'has-error': errors?.length,
        })}
      />
    )
  },
  { displayName: 'StatusSelect' }
)

const [ArrayTablePaginationProvider, usePaginationContext] = createContextHook<PaginationAction>('ArrayTablePagination')
// 空分页对象保持模块级引用稳定，未包裹分页组件时复用同一份空值
const EMPTY_PAGINATION: PaginationAction = {}
const usePagination = () => usePaginationContext(true) ?? EMPTY_PAGINATION

const ArrayTablePagination: ReactFC<IArrayTablePaginationProps> = props => {
  const [current, setCurrent] = useState(() => props.current ?? 1)
  const prefixCls = usePrefixCls('formvk-array-table')
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const [pageSize, setPageSize] = useState(props.pageSize || 10)
  // antd v6 SizeType 移除了 'default'，缺省归一到 'middle'
  const size: SizeType = props.size ?? 'middle'
  const dataSource = props.dataSource || []
  const showPagination = props.showPagination
  const startIndex = (current - 1) * pageSize
  const endIndex = startIndex + pageSize - 1
  const total = dataSource?.length || 0
  const totalPage = Math.ceil(total / pageSize)
  const pages = Array.from({ length: totalPage }, (_, index) => {
    const page = index + 1
    return {
      label: page,
      value: page,
    }
  })
  const handleChange = useCallback((nextPage: number) => {
    setCurrent(nextPage)
  }, [])
  const handleSizeChange = useCallback((_: number, nextPageSize: number) => {
    setPageSize(nextPageSize)
  }, [])

  // 渲染期对齐 props.pageSize 变化（React 官方推荐的 state 派生模式，避免 effect 级联渲染）
  const [prevPageSizeProp, setPrevPageSizeProp] = useState(props.pageSize)
  if (props.pageSize !== prevPageSizeProp) {
    setPrevPageSizeProp(props.pageSize)
    setPageSize(props.pageSize || 10)
  }

  // 受控 current 变化时同步内部页码
  const [prevCurrentProp, setPrevCurrentProp] = useState(props.current)
  if (props.current !== prevCurrentProp) {
    setPrevCurrentProp(props.current)
    setCurrent(props.current ?? 1)
  }

  // 数据缩减后当前页越界时回退到末页
  if (totalPage > 0 && totalPage < current) {
    setCurrent(totalPage)
  }

  const renderPagination = () => {
    if (!showPagination || totalPage < 1) return
    return (
      <div className={cls(`${prefixCls}-pagination`, hashId, cssVarCls)}>
        <Space>
          <StatusSelect
            value={current}
            pageSize={pageSize}
            onChange={handleChange}
            options={pages}
            notFoundContent={false}
          />
          <Pagination
            {...props}
            pageSize={pageSize}
            current={current}
            total={dataSource.length}
            size={size}
            showSizeChanger={true}
            onShowSizeChange={handleSizeChange}
            onChange={handleChange}
          />
        </Space>
      </div>
    )
  }

  const paginationContext = useMemo(
    () => ({ current, totalPage, pageSize, startIndex, showPagination, changePage: handleChange }),
    [current, totalPage, pageSize, startIndex, showPagination, handleChange]
  )

  return (
    <ArrayTablePaginationProvider value={paginationContext}>
      {props.children?.(showPagination ? dataSource?.slice(startIndex, endIndex + 1) : dataSource, renderPagination(), {
        startIndex,
      })}
    </ArrayTablePaginationProvider>
  )
}

const WrapperComp = (props: HTMLAttributes<HTMLTableSectionElement>) => {
  const setTbodyEl = useTableBodyRefContext(true)
  const field = useField<ArrayField>()
  const prefixCls = usePrefixCls('formvk-array-table')
  if (!field) return null
  const dataSource = Array.isArray(field.value) ? field.value.slice() : []

  return (
    // 行 id 来自全局 index，list 直接传全量数据即可，不能再叠加 start，否则分页后 id 会偏移
    <SortableItems list={dataSource}>
      <tbody ref={setTbodyEl} {...props} className={cls(`${prefixCls}-sort-helper`, props.className)} />
    </SortableItems>
  )
}

type RowProps = HTMLAttributes<HTMLTableRowElement> & {
  'data-index'?: number
}

const RowComp: ReactFC<HTMLAttributes<HTMLTableRowElement>> = props => {
  const prefixCls = usePrefixCls('formvk-array-table')
  // 拖拽与样式定位依赖数组中的全局索引，不能使用可能被 recordKey 替换掉的 data-row-key
  const index = Number((props as RowProps)['data-index']) || 0
  return (
    <SortableRow
      lockAxis="y"
      {...props}
      index={index}
      className={cls(props.className, `${prefixCls}-row-${index + 1}`)}
    />
  )
}

export type IArrayTableProps = Omit<TableProps<any>, 'onChange' | 'columns' | 'dataSource' | 'components' | 'rowKey'> &
  IArrayBaseProps

const InternalArrayTable: ReactFC<IArrayTableProps> = observer((props: IArrayTableProps) => {
  const { disabled, onAdd, onCopy, onRemove, onMoveUp, onMoveDown, ...restProps } = props
  const [tbodyEl, setTbodyEl] = useState<HTMLTableSectionElement | null>(null)
  const field = useField<ArrayField>()
  const prefixCls = usePrefixCls('formvk-array-table')
  const [hashId, cssVarCls] = useStyle(prefixCls)
  // Hook 必须在 early return 之前调用，保证渲染间调用顺序一致
  const sources = useArrayTableSources()
  const addition = useAddition()
  // 不能改写表单值：基于记录构造浅拷贝并附加行索引，null 或原始值也能安全渲染
  const rawValue = field?.value
  const dataSource = Array.isArray(rawValue)
    ? rawValue.map((item, index) =>
        Object.assign({}, item && typeof item === 'object' ? item : {}, { [indexKey]: index })
      )
    : []
  const columns = useArrayTableColumns(dataSource, field, sources)
  const pagination = isBool(props.pagination) ? {} : props.pagination
  const showPagination = isBool(props.pagination) ? props.pagination : true
  if (!field) return null
  const defaultRowKey = (record: any) => {
    const index = record[indexKey]
    // 行 key 优先使用内核 recordKey，未配置时回退到数组索引
    return field?.getRecordKey(index) ?? index
  }
  const addTdStyles = (id: number) => {
    const helper = tbodyEl
    const node = helper?.querySelector(`.${prefixCls}-row-${id}`)
    const tds = node?.querySelectorAll('td')
    if (!helper || !tds) return
    requestAnimationFrame(() => {
      helper.querySelectorAll('td').forEach((td, index) => {
        if (tds[index]) {
          td.style.width = getComputedStyle(tds[index]).width
        }
      })
    })
  }
  const tableProps = { ...restProps } as TableProps<any> & { value?: unknown }
  // 内核注入的 value / onChange 会污染数组字段值，不能透传给 Table
  delete tableProps.value
  delete tableProps.onChange

  return (
    <ArrayTablePagination {...pagination} dataSource={dataSource} showPagination={showPagination}>
      {(pageDataSource, pager) => {
        return (
          <div className={cls(prefixCls, hashId, cssVarCls)}>
            <ArrayBase
              disabled={disabled}
              onAdd={onAdd}
              onCopy={onCopy}
              onRemove={onRemove}
              onMoveUp={onMoveUp}
              onMoveDown={onMoveDown}
            >
              <TableBodyRefProvider value={setTbodyEl}>
                <SortableRoot
                  onSortStart={event => addTdStyles(event.active.id as number)}
                  onSortEnd={({ oldIndex, newIndex }) => field.move(oldIndex, newIndex)}
                >
                  <Table
                    size="small"
                    bordered
                    {...tableProps}
                    // 行 key 由数组字段的 recordKey 统一管理
                    rowKey={defaultRowKey}
                    onRow={(record, rowIndex): RowProps => ({
                      ...props.onRow?.(record, rowIndex),
                      'data-index': record[indexKey],
                    })}
                    pagination={false}
                    columns={columns}
                    dataSource={pageDataSource}
                    components={{
                      body: {
                        wrapper: WrapperComp as any,
                        row: RowComp as any,
                      },
                    }}
                  />
                </SortableRoot>
              </TableBodyRefProvider>
              <div style={{ marginTop: 5, marginBottom: 5 }}>{pager}</div>
              {sources.map((column, key) => {
                //专门用来承接对Column的状态管理
                if (!isColumnComponent(column.schema)) return
                return createElement(RecursionField, {
                  name: column.name,
                  schema: column.schema,
                  onlyRenderSelf: true,
                  key,
                })
              })}
              {addition}
            </ArrayBase>
          </div>
        )
      }}
    </ArrayTablePagination>
  )
})

export const ArrayTableAddition: ReactFC<IAdditionProps> = props => {
  const array = useArray()
  const { current = 1, pageSize = 10, showPagination = true, changePage } = usePagination()
  return (
    <Addition
      {...props}
      onClick={e => {
        // Addition 内部先写入新行再触发 onClick，这里的 total 已包含新增项
        const total = array?.field?.value?.length || 0
        const nextPage = Math.ceil(total / pageSize)
        if (showPagination && nextPage !== current && isFn(changePage)) {
          changePage(nextPage)
        }
        props.onClick?.(e)
      }}
    />
  )
}

ArrayTableAddition.displayName = 'ArrayTableAddition'

export const ArrayTable = InternalArrayTable
