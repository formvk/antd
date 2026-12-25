import { PlusOutlined } from '@ant-design/icons'
import { Form } from '@formvk/antd'
import { createForm } from '@formvk/core'
import { usePrefix, TextWidget } from '@formvk/designable-react'
import { observer } from '@formvk/reactive-react'
import { Button } from 'antd'
import cls from 'classnames'
import { Fragment, useMemo } from 'react'

import { SetterSchemaField } from '../../compat/components'
import { ValueInput } from '../ValueInput'
import { Header } from './Header'
import { traverseTree } from './shared'
import { useDataSourceSetterStyles } from './styles'
import type { ITreeDataSource } from './types'

export interface IDataSettingPanelProps {
  treeDataSource: ITreeDataSource
  allowExtendOption?: boolean
  effects?: (form: any) => void
}

export const DataSettingPanel = observer<IDataSettingPanelProps>(props => {
  const { allowExtendOption, effects } = props
  const { selectedKey, dataSource } = props.treeDataSource
  const dataSourceLength = dataSource.length
  const prefix = usePrefix('data-source-setter')
  const { styles } = useDataSourceSetterStyles()
  const form = useMemo(() => {
    let values: any
    const items = dataSource.slice(0, dataSourceLength)
    traverseTree(items, dataItem => {
      if (dataItem.key === selectedKey) {
        values = dataItem
      }
    })
    return createForm({
      values,
      effects: effects as any,
    })
  }, [selectedKey, dataSource, dataSourceLength, effects])

  const mapSchema = useMemo(
    () => ({
      type: 'array',
      name: 'map',
      component: 'ArrayItems',
      items: {
        type: 'object',
        decorator: 'ArrayItems.Item',
        decoratorProps: { type: 'divide' },
        properties: {
          label: {
            type: 'string',
            title: <TextWidget token="SettingComponents.DataSourceSetter.label" />,
            decorator: 'FormItem',
            disabled: !allowExtendOption,
            name: 'label',
            component: 'Input',
          },
          value: {
            type: 'string',
            title: <TextWidget token="SettingComponents.DataSourceSetter.value" />,
            decorator: 'FormItem',
            name: 'value',
            component: 'ValueInput',
          },
          remove: {
            type: 'void',
            component: 'ArrayItems.Remove',
            visible: allowExtendOption,
            componentProps: {
              style: {
                margin: 5,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              },
            },
          },
        },
      },
    }),
    [allowExtendOption]
  )

  if (!props.treeDataSource.selectedKey)
    return (
      <Fragment>
        <Header title={<TextWidget token="SettingComponents.DataSourceSetter.nodeProperty" />} extra={null} />
        <div className={cls(prefix + '-layout-item-content', styles.layoutItemContent)}>
          <TextWidget token="SettingComponents.DataSourceSetter.pleaseSelectNode" />
        </div>
      </Fragment>
    )
  return (
    <Fragment>
      <Header
        title={<TextWidget token="SettingComponents.DataSourceSetter.nodeProperty" />}
        extra={
          allowExtendOption ? (
            <Button
              type="text"
              onClick={() => {
                const mapField: any = form.query('map').take()
                mapField?.push?.({})
              }}
              icon={<PlusOutlined />}
            >
              <TextWidget token="SettingComponents.DataSourceSetter.addKeyValuePair" />
            </Button>
          ) : null
        }
      />
      <div className={cls(prefix + '-layout-item-content', styles.layoutItemContent)}>
        <Form form={form as any} labelWidth={60} wrapperWidth={160}>
          {/*
            FormVK RecursionField 仅在 props.name 有效时才创建 array 字段；
            写在根 schema 内的 name 不会被当作字段名入口（会退化为渲染 properties 插槽，
            而 array schema 只有 items，最终整行为空），因此必须通过 name prop 传入。
          */}
          <SetterSchemaField schema={mapSchema} name="map" components={{ ValueInput }} />
        </Form>
      </div>
    </Fragment>
  )
})
