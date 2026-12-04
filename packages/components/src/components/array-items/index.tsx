import type { ArrayField } from '@formvk/core'
import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { ISchema } from '@formvk/schema'
import cls from 'classnames'
import type { HTMLAttributes } from 'react'

import { usePrefixCls } from '../../hooks'
import type { ArrayItemSchemaMode } from '../../shared'
import { getArrayItemSchema, isComponentOf, SortableContainer, SortableElement } from '../../shared'
import { ArrayBase, ArrayBaseItem } from '../array-base'
import type { IArrayBaseProps } from '../array-base'
import { useStyle } from './style'

const SortableItem = SortableElement(props => {
  const prefixCls = usePrefixCls('formvk-array-items')
  const [hashId, cssVarCls] = useStyle(prefixCls)

  return (
    <div {...props} className={cls(`${prefixCls}-item`, hashId, cssVarCls, props.className)}>
      {props.children}
    </div>
  )
})

const SortableList = SortableContainer(props => {
  const prefixCls = usePrefixCls('formvk-array-items')
  const [hashId, cssVarCls] = useStyle(prefixCls)
  return (
    <div {...props} className={cls(`${prefixCls}-list`, hashId, cssVarCls, props.className)}>
      {props.children}
    </div>
  )
})

const isAdditionComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'Addition')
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

export interface IArrayItemsProps extends Omit<HTMLAttributes<HTMLDivElement>, keyof IArrayBaseProps>, IArrayBaseProps {
  /**
   * `items` 为数组（元组）时，索引超出元组长度的 schema 取用策略
   * @default 'first'
   */
  itemSchemaMode?: ArrayItemSchemaMode
}

const InternalArrayItems: ReactFC<IArrayItemsProps> = observer(props => {
  const { itemSchemaMode, disabled, onAdd, onCopy, onRemove, onMoveUp, onMoveDown, ...restProps } = props
  const field = useField<ArrayField>()
  const prefixCls = usePrefixCls('formvk-array-items')
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const schema = useFieldSchema()
  const addition = useAddition()
  if (!field) return null
  if (!schema) throw new Error('can not found schema object')
  const dataSource = Array.isArray(field.value) ? field.value : []
  const containerProps = { ...restProps } as HTMLAttributes<HTMLDivElement> & { value?: unknown }
  // 内核注入的 value / onChange 会污染根节点 DOM，不能透传
  delete containerProps.value
  delete containerProps.onChange
  return (
    <ArrayBase
      disabled={disabled}
      onAdd={onAdd}
      onCopy={onCopy}
      onRemove={onRemove}
      onMoveUp={onMoveUp}
      onMoveDown={onMoveDown}
    >
      <div {...containerProps} className={cls(prefixCls, hashId, cssVarCls, props.className)}>
        <SortableList
          list={dataSource.slice()}
          className={`${prefixCls}-sort-helper`}
          onSortEnd={event => {
            const { oldIndex, newIndex } = event
            field.move(oldIndex, newIndex)
          }}
        >
          {dataSource?.map((_, index) => {
            const items = getArrayItemSchema(schema.items, index, itemSchemaMode)
            return (
              // 数组项 key 由字段的 recordKey 解析，未配置时回退到索引
              <ArrayBaseItem key={field.getRecordKey(index)} index={index} record={() => field.value?.[index]}>
                <SortableItem lockAxis="y" index={index}>
                  <div className={`${prefixCls}-item-inner`}>
                    {items ? <RecursionField schema={items} name={index} /> : null}
                  </div>
                </SortableItem>
              </ArrayBaseItem>
            )
          })}
        </SortableList>
        {addition}
      </div>
    </ArrayBase>
  )
})

export const ArrayItemsItem: ReactFC<
  HTMLAttributes<HTMLDivElement> & {
    type?: 'card' | 'divide'
  }
> = props => {
  const prefixCls = usePrefixCls('formvk-array-items')
  const [hashId, cssVarCls] = useStyle(prefixCls)
  return (
    <div {...props} className={cls(`${prefixCls}-${props.type || 'card'}`, hashId, cssVarCls, props.className)}>
      {props.children}
    </div>
  )
}

export const ArrayItems = InternalArrayItems
