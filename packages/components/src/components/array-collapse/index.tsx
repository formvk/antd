import type { ArrayField } from '@formvk/core'
import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import type { ISchema } from '@formvk/schema'
import { toArr } from '@formvk/shared'
import { Badge, Card, Collapse, Empty } from 'antd'
import type { CollapseProps } from 'antd/es/collapse'
import cls from 'classnames'
import { useEffect, useState } from 'react'

import { usePrefixCls } from '../../hooks'
import type { ArrayItemSchemaMode, ArrayTitleRender } from '../../shared'
import { getArrayItemSchema, isComponentOf } from '../../shared'
import { ArrayBase, ArrayBaseItem } from '../array-base'
import type { IArrayBaseProps } from '../array-base'
import { useStyle } from './style'

export interface IArrayCollapseProps extends CollapseProps, IArrayBaseProps {
  defaultOpenPanelCount?: number
  /**
   * `items` 为数组（元组）时，索引超出元组长度的 schema 取用策略
   * @default 'first'
   */
  itemSchemaMode?: ArrayItemSchemaMode
  /** 自定义面板标题，缺省渲染 panel header / 字段 title */
  renderTitle?: ArrayTitleRender
}

const isAdditionComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'Addition')
}

const isIndexComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'Index')
}

const isRemoveComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'Remove')
}

const isMoveUpComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'MoveUp')
}

const isMoveDownComponent = (schema: ISchema) => {
  return isComponentOf(schema.component, 'MoveDown')
}

const isOperationComponent = (schema: ISchema) => {
  return (
    isAdditionComponent(schema) || isRemoveComponent(schema) || isMoveDownComponent(schema) || isMoveUpComponent(schema)
  )
}

const takeDefaultActiveKeys = (field: ArrayField, defaultOpenPanelCount: number) => {
  const dataSource = Array.isArray(field.value) ? field.value : []
  return dataSource.slice(0, defaultOpenPanelCount).map((_, index) => String(field.getRecordKey(index)))
}

const insertActiveKeys = (activeKeys: string[], index: number) => {
  if (activeKeys.length <= index) return activeKeys.concat(String(index))
  return activeKeys.reduce<string[]>((buf, key) => {
    const keyIndex = Number(key)
    // 非数字 key（自定义 recordKey）不参与索引重排，原样保留
    if (!Number.isFinite(keyIndex)) return buf.concat(key)
    if (keyIndex < index) return buf.concat(key)
    if (keyIndex === index) return buf.concat([key, String(keyIndex + 1)])
    return buf.concat(String(keyIndex + 1))
  }, [])
}

const InternalArrayCollapse: ReactFC<IArrayCollapseProps> = observer(props => {
  const {
    itemSchemaMode,
    renderTitle,
    defaultActiveKey,
    activeKey: activeKeyProp,
    onChange,
    disabled,
    onAdd,
    onCopy,
    onRemove,
    onMoveUp,
    onMoveDown,
    ...restProps
  } = props
  const field = useField<ArrayField>()
  const schema = useFieldSchema()
  const prefixCls = usePrefixCls('formvk-array-collapse', props)
  const [hashId, cssVarCls] = useStyle(prefixCls, `${prefixCls}-item`)
  const collapseProps = { ...restProps } as CollapseProps & { value?: unknown }
  // 内核注入的 value 不能透传给 Collapse
  delete collapseProps.value
  // Hook 必须在 early return 之前调用，保证渲染间调用顺序一致
  const dataSource = Array.isArray(field?.value) ? field.value : []
  const defaultOpenPanelCount = props.defaultOpenPanelCount ?? 5
  const [innerActiveKeys, setInnerActiveKeys] = useState<string[]>(() => {
    if (defaultActiveKey !== undefined) return toArr(defaultActiveKey).map(String)
    return field ? takeDefaultActiveKeys(field, defaultOpenPanelCount) : []
  })
  const activeKeys = activeKeyProp !== undefined ? toArr(activeKeyProp).map(String) : innerActiveKeys

  useEffect(() => {
    // defaultActiveKey 属于初始值，数据首次挂载后不应被默认展开数量覆盖
    if (defaultActiveKey !== undefined) return
    if (field && !field.modified && dataSource.length) {
      setInnerActiveKeys(takeDefaultActiveKeys(field, defaultOpenPanelCount))
    }
  }, [dataSource.length, defaultActiveKey, field, defaultOpenPanelCount])
  if (!field) return null
  if (!schema) throw new Error('can not found schema object')

  const renderAddition = () => {
    return schema.reduceProperties((addition, propertySchema, key) => {
      if (isAdditionComponent(propertySchema)) {
        return <RecursionField schema={propertySchema} name={key} />
      }
      return addition
    }, null)
  }
  const renderEmpty = () => {
    if (dataSource.length) return
    return (
      <Card className={cls(`${prefixCls}-item`, hashId, cssVarCls, props.className)}>
        <Empty />
      </Card>
    )
  }

  const renderItems = () => {
    return (
      <Collapse
        {...collapseProps}
        activeKey={activeKeys}
        onChange={(keys: string[]) => {
          setInnerActiveKeys(toArr(keys))
          onChange?.(keys)
        }}
        className={cls(`${prefixCls}-item`, hashId, cssVarCls, props.className)}
        items={dataSource.flatMap((item, index) => {
          const items = getArrayItemSchema(schema.items, index, itemSchemaMode)

          if (!items) return []
          // componentProps 统一从数组项的 schema 读取，字段查询结果与之同源
          const panelProps = items.get('componentProps') || {}
          const header = () => {
            const headerText = renderTitle ? renderTitle(field, index) : panelProps.header || field.title

            const path = field.address.concat(index)
            const errors = field.form.queryFeedbacks({
              type: 'error',
              address: `${path}.**`,
            })
            return (
              <ArrayBaseItem index={index} record={() => field.value?.[index]}>
                <RecursionField
                  schema={items}
                  name={index}
                  filterProperties={propertySchema => {
                    if (!isIndexComponent(propertySchema)) return false
                    return true
                  }}
                  onlyRenderProperties
                />
                {errors.length ? (
                  <Badge size="small" count={errors.length}>
                    {headerText}
                  </Badge>
                ) : (
                  headerText
                )}
              </ArrayBaseItem>
            )
          }

          const extra = (
            <ArrayBaseItem index={index} record={item}>
              {panelProps.extra}
              <RecursionField
                schema={items}
                name={index}
                filterProperties={propertySchema => {
                  if (!isOperationComponent(propertySchema)) return false
                  return true
                }}
                onlyRenderProperties
              />
            </ArrayBaseItem>
          )

          const content = (
            <RecursionField
              schema={items}
              name={index}
              filterProperties={propertySchema => {
                if (isIndexComponent(propertySchema)) return false
                if (isOperationComponent(propertySchema)) return false
                return true
              }}
            />
          )
          // 数组项 key 由字段的 recordKey 解析，未配置时回退到索引
          return [
            {
              ...panelProps,
              forceRender: true,
              key: String(field.getRecordKey(index)),
              label: header(),
              extra,
              children: (
                <ArrayBaseItem index={index} record={item}>
                  {content}
                </ArrayBaseItem>
              ),
            },
          ]
        })}
      />
    )
  }
  return (
    <ArrayBase
      disabled={disabled}
      onCopy={onCopy}
      onRemove={onRemove}
      onMoveUp={onMoveUp}
      onMoveDown={onMoveDown}
      onAdd={index => {
        if (field.recordKey) {
          const key = String(field.getRecordKey(index))
          setInnerActiveKeys(keys => (keys.includes(key) ? keys : keys.concat(key)))
        } else {
          setInnerActiveKeys(keys => insertActiveKeys(keys, index))
        }
        onAdd?.(index)
      }}
    >
      {renderEmpty()}
      {renderItems()}
      {renderAddition()}
    </ArrayBase>
  )
})

export const ArrayCollapse = InternalArrayCollapse
