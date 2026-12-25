import { PlusOutlined } from '@ant-design/icons'
import { SchemaForm } from '@formvk/antd'
import { createForm } from '@formvk/core'
import { usePrefix, TextWidget } from '@formvk/designable-react'
import { observer } from '@formvk/reactive-react'
import { Button } from 'antd'
import cls from 'classnames'
import { Fragment, useMemo } from 'react'

import { SetterComponents } from '../../compat/components'
import { Header } from './Header'
import { traverseTree } from './shared'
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
      type: 'object',
      properties: {
        map: {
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
        },
      },
    }),
    [allowExtendOption]
  )

  if (!props.treeDataSource.selectedKey)
    return (
      <Fragment>
        <Header title={<TextWidget token="SettingComponents.DataSourceSetter.nodeProperty" />} extra={null} />
        <div className={cls(`${prefix}-layout-item-content`)}>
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
      <div className={cls(`${prefix}-layout-item-content`)}>
        <SchemaForm
          form={form as any}
          labelWidth={60}
          wrapperWidth={160}
          schema={mapSchema as any}
          components={SetterComponents}
        />
      </div>
    </Fragment>
  )
})
