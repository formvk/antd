import type { ArrayField } from '@formvk/core'
import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { ISchema } from '@formvk/schema'
import { Card, Empty } from 'antd'
import type { CardProps } from 'antd/es/card'
import cls from 'classnames'

import { usePrefixCls } from '../../hooks'
import type { ArrayItemSchemaMode, ArrayTitleRender } from '../../shared'
import { getArrayItemSchema, isComponentOf } from '../../shared'
import { ArrayBase, ArrayBaseItem } from '../array-base'
import type { IArrayBaseProps } from '../array-base'
import { useStyle } from './style'

const isAdditionComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'Addition')
}

const isIndexComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'Index')
}

const isRemoveComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'Remove')
}

const isCopyComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'Copy')
}

const isMoveUpComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'MoveUp')
}

const isMoveDownComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'MoveDown')
}

const isOperationComponent = (schema: ISchema) => {
  return (
    isAdditionComponent(schema) ||
    isRemoveComponent(schema) ||
    isCopyComponent(schema) ||
    isMoveDownComponent(schema) ||
    isMoveUpComponent(schema)
  )
}

export interface IArrayCardsProps extends Omit<CardProps, 'onCopy'>, IArrayBaseProps {
  /**
   * `items` 为数组（元组）时，索引超出元组长度的 schema 取用策略
   * @default 'first'
   */
  itemSchemaMode?: ArrayItemSchemaMode
  /** 自定义数组项标题，缺省渲染 `title` / 字段 title */
  renderTitle?: ArrayTitleRender
}

export const ArrayCards: ReactFC<IArrayCardsProps> = observer(props => {
  const { itemSchemaMode, renderTitle, disabled, onAdd, onCopy, onRemove, onMoveUp, onMoveDown, ...restProps } = props
  const field = useField<ArrayField>()
  const schema = useFieldSchema()
  if (!field) return null
  const dataSource = Array.isArray(field.value) ? field.value : []
  const prefixCls = usePrefixCls('formvk-array-cards', props)
  const [hashId, cssVarCls] = useStyle(prefixCls, `${prefixCls}-item`)
  const cardProps = { ...restProps } as Omit<CardProps, 'onCopy'> & { value?: unknown }
  // 内核注入的 value / onChange 不能透传给 Card
  delete cardProps.value
  delete cardProps.onChange

  if (!schema) throw new Error('can not found schema object')

  const renderItems = () => {
    return dataSource?.map((_, index) => {
      const items = getArrayItemSchema(schema.items, index, itemSchemaMode)
      const title = (
        <span>
          {items ? (
            <RecursionField
              schema={items}
              name={index}
              filterProperties={propertySchema => {
                if (!isIndexComponent(propertySchema)) return false
                return true
              }}
              onlyRenderProperties
            />
          ) : null}
          {renderTitle ? renderTitle(field, index) : props.title || field.title}
        </span>
      )
      const extra = (
        <span>
          {items ? (
            <RecursionField
              schema={items}
              name={index}
              filterProperties={propertySchema => {
                if (!isOperationComponent(propertySchema)) return false
                return true
              }}
              onlyRenderProperties
            />
          ) : null}
          {props.extra}
        </span>
      )
      const content = items ? (
        <RecursionField
          schema={items}
          name={index}
          filterProperties={propertySchema => {
            if (isIndexComponent(propertySchema)) return false
            if (isOperationComponent(propertySchema)) return false
            return true
          }}
        />
      ) : null
      return (
        // 数组项 key 由字段的 recordKey 解析，未配置时回退到索引
        <ArrayBaseItem key={field.getRecordKey(index)} index={index} record={() => field.value?.[index]}>
          <Card
            {...cardProps}
            className={cls(`${prefixCls}-item`, hashId, cssVarCls, props.className)}
            title={title}
            extra={extra}
          >
            {content}
          </Card>
        </ArrayBaseItem>
      )
    })
  }

  const renderAddition = () => {
    return schema.reduceProperties((addition, propertySchema, key) => {
      if (isAdditionComponent(propertySchema)) {
        return <RecursionField schema={propertySchema} name={key} />
      }
      return addition
    }, null)
  }

  const renderEmpty = () => {
    if (dataSource?.length) return
    return (
      <Card
        {...cardProps}
        className={cls(`${prefixCls}-item`, hashId, cssVarCls, props.className)}
        title={props.title || field.title}
      >
        <Empty />
      </Card>
    )
  }

  return (
    <ArrayBase
      disabled={disabled}
      onAdd={onAdd}
      onCopy={onCopy}
      onRemove={onRemove}
      onMoveUp={onMoveUp}
      onMoveDown={onMoveDown}
    >
      {renderEmpty()}
      {renderItems()}
      {renderAddition()}
    </ArrayBase>
  )
})
