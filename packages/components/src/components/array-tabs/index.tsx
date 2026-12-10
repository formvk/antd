import type { ArrayField } from '@formvk/core'
import { RecursionField, useField, useFieldSchema } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import type { ReactFC } from '@formvk/reactive-react'
import { Badge, Tabs } from 'antd'
import type { TabsProps } from 'antd/es/tabs'
import { useState } from 'react'
import type { FC, PropsWithChildren, ReactNode } from 'react'

import type { ArrayItemSchemaMode, ArrayTitleRender } from '../../shared'
import { getArrayItemSchema, isArrayItemAddress } from '../../shared'
import { ArrayBase } from '../array-base'
import type { IArrayBaseProps } from '../array-base'

export interface IArrayTabsProps extends Omit<TabsProps, 'onCopy'>, IArrayBaseProps {
  /**
   * `items` 为数组（元组）时，索引超出元组长度的 schema 取用策略
   * @default 'first'
   */
  itemSchemaMode?: ArrayItemSchemaMode
  /** 自定义标签标题，缺省渲染字段 title + 序号 */
  renderTitle?: ArrayTitleRender
}

interface IFeedbackBadgeProps {
  index: number
  title?: ReactNode
}

const FeedbackBadge: ReactFC<IFeedbackBadgeProps> = observer(props => {
  const field = useField<ArrayField>()
  if (!field) return null
  const tab = props.title === undefined ? `${field.title || 'Untitled'} ${props.index + 1}` : props.title
  const errors = field.errors.filter(error =>
    isArrayItemAddress(field.address.toString(), props.index, error.address?.toString())
  )
  if (errors.length) {
    return (
      <Badge size="small" count={errors.length}>
        {tab}
      </Badge>
    )
  }
  return tab
})

export const ArrayTabs: FC<PropsWithChildren<IArrayTabsProps>> = observer(props => {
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
  const [innerActiveKey, setInnerActiveKey] = useState(() => defaultActiveKey ?? 'tab-0')
  const activeKey = activeKeyProp ?? innerActiveKey
  if (!field) return null
  const value = Array.isArray(field.value) ? field.value : []
  const dataSource = value?.length ? value : [{}]
  const getKey = (index: number) => String(field.getRecordKey(index))
  const tabKeys = dataSource.map((_, index) => getKey(index))
  const onEdit = (targetKey: any, type: 'add' | 'remove') => {
    if (disabled) return
    if (type === 'add') {
      field.push(null)
      const newIndex = (field.value?.length ?? 0) - 1
      setInnerActiveKey(getKey(newIndex))
      onAdd?.(newIndex)
    } else if (type === 'remove') {
      const index = dataSource.findIndex((_, i) => getKey(i) === String(targetKey))
      if (index < 0) return
      if (index - 1 > -1) {
        setInnerActiveKey(getKey(index - 1))
      }
      field.remove(index)
      onRemove?.(index)
    }
  }
  const tabsProps = { ...restProps } as Omit<TabsProps, 'onCopy'> & { value?: unknown }
  // 内核注入的 value 与 Tabs 的受控值语义冲突，不能透传给 Tabs
  delete tabsProps.value

  return (
    <ArrayBase
      disabled={disabled}
      onAdd={onAdd}
      onCopy={onCopy}
      onRemove={onRemove}
      onMoveUp={onMoveUp}
      onMoveDown={onMoveDown}
    >
      <Tabs
        {...tabsProps}
        activeKey={tabKeys.includes(activeKey) ? activeKey : tabKeys[0]}
        onChange={key => {
          setInnerActiveKey(key)
          onChange?.(key)
        }}
        type="editable-card"
        onEdit={onEdit}
        items={dataSource?.map((_, index) => {
          const items = getArrayItemSchema(schema?.items, index, itemSchemaMode)
          const key = getKey(index)
          return {
            key,
            label: <FeedbackBadge index={index} title={renderTitle ? renderTitle(field, index) : undefined} />,
            forceRender: true,
            closable: !disabled && index !== 0,
            children: items ? <RecursionField schema={items} name={index} /> : null,
          }
        })}
      />
    </ArrayBase>
  )
})
