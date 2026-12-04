import { CopyOutlined, DeleteOutlined, DownOutlined, MenuOutlined, PlusOutlined, UpOutlined } from '@ant-design/icons'
import type { ArrayField } from '@formvk/core'
import { useField, useFieldSchema } from '@formvk/react'
import type { Schema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import { clone, isStr, isUndef, isValid } from '@formvk/shared'
import { Button } from 'antd'
import type { ButtonProps } from 'antd/es/button'
import cls from 'classnames'
import { useMemo } from 'react'
import type { CSSProperties, FC, HTMLAttributes, Ref } from 'react'

import { ArrayBaseContext, ItemContext, useArray, useIndex, usePrefixCls } from '../../hooks'
import { SortableHandle } from '../../shared'
import { useStyle } from './style'

export interface IAdditionProps extends ButtonProps {
  method?: 'push' | 'unshift'
  defaultValue?: any
}

export interface IArrayBaseItemProps {
  index: number
  record: ((index: number) => Record<string, any>) | Record<string, any>
}

type CommonProps = ButtonProps & {
  index?: number
}

type CopyProps = CommonProps & {
  /**
   * 自定义副本数据，返回要插入到数组中的记录。
   * 提供后不再自动处理 recordKey，需要由返回值保证 key 唯一。
   */
  copyRecord?: (record: any, index: number) => any
}

// Copy / Remove / MoveUp / MoveDown 共用的紧凑文本按钮样式
const ACTION_BUTTON_STYLE: CSSProperties = {
  padding: '0 0 0 6px',
  width: 'auto',
  height: 'auto',
}

export interface IArrayBaseProps {
  disabled?: boolean
  onAdd?: (index: number) => void
  onCopy?: (index: number) => void
  onRemove?: (index: number) => void
  onMoveDown?: (index: number) => void
  onMoveUp?: (index: number) => void
}

export { useArray, useIndex, useRecord } from '../../hooks'
export type { IArrayBaseContext } from '../../hooks'

const getSchemaDefaultValue = (schema?: Schema): any => {
  if (schema?.type === 'array') return []
  if (schema?.type === 'object') return {}
  if (schema?.type === 'void') {
    for (const key in schema.properties) {
      const value = getSchemaDefaultValue(schema.properties[key])
      if (isValid(value)) return value
    }
  }
}

const getDefaultValue = (defaultValue: any, schema: Schema) => {
  if (isValid(defaultValue)) return clone(defaultValue)
  if (Array.isArray(schema?.items)) return getSchemaDefaultValue(schema?.items[0])
  return getSchemaDefaultValue(schema?.items)
}

const InternalArrayBase: ReactFC<IArrayBaseProps> = props => {
  const field = useField<ArrayField>()
  const schema = useFieldSchema()
  const contextValue = useMemo(
    () => ({ field: field as ArrayField, schema: schema as Schema, props }),
    [field, schema, props]
  )
  if (!field || !schema) return null
  return <ArrayBaseContext.Provider value={contextValue}>{props.children}</ArrayBaseContext.Provider>
}

export const ArrayBaseItem: ReactFC<IArrayBaseItemProps> = props => {
  const { children, ...restProps } = props
  return <ItemContext.Provider value={restProps}>{children}</ItemContext.Provider>
}

const InternalSortHandle = SortableHandle(props => {
  const prefixCls = usePrefixCls('formvk-array-base')
  const [hashId, cssVarCls] = useStyle(prefixCls, `${prefixCls}-sort-handle`)
  return (
    <MenuOutlined
      {...props}
      className={cls(`${prefixCls}-sort-handle`, hashId, cssVarCls, props.className)}
      style={{ ...props.style }}
    />
  )
})

export const SortHandle = observer<CommonProps>(
  props => {
    const array = useArray()
    if (!array) return null
    if (array.field?.pattern !== 'editable') return null
    return <InternalSortHandle {...props} />
  },
  { displayName: 'SortHandle' }
)

export const Index: FC<HTMLAttributes<HTMLSpanElement>> = props => {
  const index = useIndex()
  const prefixCls = usePrefixCls('formvk-array-base')
  const [hashId, cssVarCls] = useStyle(prefixCls)
  return (
    <span {...props} className={cls(`${prefixCls}-index`, hashId, cssVarCls, props.className)}>
      #{(index || 0) + 1}.
    </span>
  )
}
Index.displayName = 'Index'

export const Addition = observer<IAdditionProps>(
  props => {
    const self = useField()
    const array = useArray()
    const prefixCls = usePrefixCls('formvk-array-base')
    const [hashId, cssVarCls] = useStyle(prefixCls)
    if (!array) return null
    if (array.field?.pattern !== 'editable' && array.field?.pattern !== 'disabled') return null
    return (
      <Button
        type="dashed"
        block
        {...props}
        disabled={props.disabled || self?.disabled || array.props?.disabled}
        className={cls(`${prefixCls}-addition`, hashId, cssVarCls, props.className)}
        onClick={e => {
          if (array.props?.disabled) return
          const defaultValue = getDefaultValue(props.defaultValue, array.schema)
          if (props.method === 'unshift') {
            array.field?.unshift?.(defaultValue)
            array.props?.onAdd?.(0)
          } else {
            array.field?.push?.(defaultValue)
            array.props?.onAdd?.((array?.field?.value?.length ?? 0) - 1)
          }
          if (props.onClick) {
            props.onClick(e)
          }
        }}
        icon={isUndef(props.icon) ? <PlusOutlined /> : props.icon}
      >
        {props.children}
      </Button>
    )
  },
  { displayName: 'Addition' }
)
export const Copy = observer<CopyProps & { ref?: Ref<HTMLButtonElement> }, { forwardRef: true; displayName: string }>(
  (props: CopyProps & { ref?: Ref<HTMLButtonElement> }) => {
    const { ref, copyRecord, ...restProps } = props
    const self = useField()
    const array = useArray()
    const index = useIndex(props.index) || 0
    const prefixCls = usePrefixCls('formvk-array-base')
    const [hashId, cssVarCls] = useStyle(prefixCls)
    if (!array) return null
    if (array.field?.pattern !== 'editable') return null
    return (
      <Button
        type="text"
        {...restProps}
        style={{ ...ACTION_BUTTON_STYLE, ...props.style }}
        disabled={props.disabled || self?.disabled || array.props?.disabled}
        className={cls(
          `${prefixCls}-copy`,
          hashId,
          cssVarCls,
          self?.disabled ? `${prefixCls}-copy-disabled` : '',
          props.className
        )}
        ref={ref}
        onClick={e => {
          if (self?.disabled) return
          e.stopPropagation()
          if (array.props?.disabled) return
          if (props.onClick) {
            props.onClick(e)
            if (e.defaultPrevented) return
          }
          const source = array?.field?.value?.[index]
          const value = copyRecord ? copyRecord(source, index) : clone(source)
          const recordKey = array?.field?.recordKey
          // 默认克隆会带上原记录的 key，移除字符串形式的 recordKey 字段避免副本重复
          if (!copyRecord && isStr(recordKey) && value && typeof value === 'object') {
            delete value[recordKey]
          }
          const distIndex = index + 1
          array.field?.insert?.(distIndex, value)
          array.props?.onCopy?.(distIndex)
        }}
        icon={isUndef(props.icon) ? <CopyOutlined /> : props.icon}
      >
        {props.children}
      </Button>
    )
  },
  { forwardRef: true, displayName: 'Copy' }
)

export const Remove = observer<
  CommonProps & { ref?: Ref<HTMLButtonElement> },
  { forwardRef: true; displayName: string }
>(
  (props: CommonProps & { ref?: Ref<HTMLButtonElement> }) => {
    const { ref, ...restProps } = props
    const index = useIndex(props.index)
    const self = useField()
    const array = useArray()
    const prefixCls = usePrefixCls('formvk-array-base')
    const [hashId, cssVarCls] = useStyle(prefixCls)

    if (!array) return null
    if (array.field?.pattern !== 'editable') return null
    return (
      <Button
        type="text"
        {...restProps}
        style={{ ...ACTION_BUTTON_STYLE, ...props.style }}
        disabled={props.disabled || self?.disabled || array.props?.disabled}
        className={cls(
          `${prefixCls}-remove`,
          hashId,
          cssVarCls,
          self?.disabled ? `${prefixCls}-remove-disabled` : '',
          props.className
        )}
        ref={ref}
        onClick={e => {
          if (self?.disabled) return
          e.stopPropagation()
          if (props.onClick) {
            props.onClick(e)
            if (e.defaultPrevented) return
          }
          array.field?.remove?.(index)
          array.props?.onRemove?.(index)
        }}
        icon={isUndef(props.icon) ? <DeleteOutlined /> : props.icon}
      >
        {props.children}
      </Button>
    )
  },
  { forwardRef: true, displayName: 'Remove' }
)

export const MoveDown = observer<
  CommonProps & { ref?: Ref<HTMLButtonElement> },
  { forwardRef: true; displayName: string }
>(
  (props: CommonProps & { ref?: Ref<HTMLButtonElement> }) => {
    const { ref, ...restProps } = props
    const index = useIndex(props.index)
    const self = useField()
    const array = useArray()
    const prefixCls = usePrefixCls('formvk-array-base')
    if (!array) return null
    if (array.field?.pattern !== 'editable') return null
    return (
      <Button
        type="text"
        {...restProps}
        style={{ ...ACTION_BUTTON_STYLE, ...props.style }}
        disabled={props.disabled || self?.disabled || array.props?.disabled}
        className={cls(
          `${prefixCls}-move-down`,
          self?.disabled ? `${prefixCls}-move-down-disabled` : '',
          props.className
        )}
        ref={ref}
        onClick={e => {
          if (self?.disabled) return
          e.stopPropagation()
          if (props.onClick) {
            props.onClick(e)
            if (e.defaultPrevented) return
          }
          array.field?.moveDown?.(index)
          array.props?.onMoveDown?.(index)
        }}
        icon={isUndef(props.icon) ? <DownOutlined /> : props.icon}
      >
        {props.children}
      </Button>
    )
  },
  { forwardRef: true, displayName: 'MoveDown' }
)

export const MoveUp = observer<
  CommonProps & { ref?: Ref<HTMLButtonElement> },
  { forwardRef: true; displayName: string }
>(
  (props: CommonProps & { ref?: Ref<HTMLButtonElement> }) => {
    const { ref, ...restProps } = props
    const index = useIndex(props.index)
    const self = useField()
    const array = useArray()
    const prefixCls = usePrefixCls('formvk-array-base')
    if (!array) return null
    if (array.field?.pattern !== 'editable') return null
    return (
      <Button
        type="text"
        {...restProps}
        style={{ ...ACTION_BUTTON_STYLE, ...props.style }}
        disabled={props.disabled || self?.disabled || array.props?.disabled}
        className={cls(`${prefixCls}-move-up`, self?.disabled ? `${prefixCls}-move-up-disabled` : '', props.className)}
        ref={ref}
        onClick={e => {
          if (self?.disabled) return
          e.stopPropagation()
          if (props.onClick) {
            props.onClick(e)
            if (e.defaultPrevented) return
          }
          array?.field?.moveUp(index)
          array?.props?.onMoveUp?.(index)
        }}
        icon={isUndef(props.icon) ? <UpOutlined /> : props.icon}
      >
        {props.children}
      </Button>
    )
  },
  { forwardRef: true, displayName: 'MoveUp' }
)

export const ArrayBase = InternalArrayBase
