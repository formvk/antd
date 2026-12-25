import type { Form } from '@formvk/core'
import { usePrefix, useTheme, TextWidget } from '@formvk/designable-react'
import { observable } from '@formvk/reactive'
import { observer } from '@formvk/reactive-react'
import { Modal, Button } from 'antd'
import cls from 'classnames'
import React, { Fragment, useMemo, useState } from 'react'

import { DataSettingPanel } from './DataSettingPanel'
import { transformDataToValue, transformValueToData } from './shared'
import { useDataSourceSetterStyle } from './styles'
import { TreePanel } from './TreePanel'
import type { IDataSourceItem, ITreeDataSource } from './types'

export interface IDataSourceSetterProps {
  className?: string
  style?: React.CSSProperties
  onChange: (dataSource: IDataSourceItem[]) => void
  value: IDataSourceItem[]
  allowTree?: boolean
  allowExtendOption?: boolean
  defaultOptionValue?: {
    label: string
    value: any
  }[]
  effects?: (form: Form<any>) => void
}

const defaultEffects = () => {}

export const DataSourceSetter = observer<IDataSourceSetterProps>(props => {
  const {
    className,
    value = [],
    onChange,
    allowTree = true,
    allowExtendOption = true,
    defaultOptionValue,
    effects = defaultEffects,
  } = props
  const theme = useTheme()
  const prefix = usePrefix('data-source-setter')
  const [hashId, cssVarCls] = useDataSourceSetterStyle(prefix)
  const [modalOpen, setModalOpen] = useState(false)
  const treeDataSource: ITreeDataSource = useMemo(
    () =>
      observable({
        dataSource: transformValueToData(value),
        selectedKey: '',
      }),
    [value]
  )
  const openModal = () => setModalOpen(true)
  const closeModal = () => setModalOpen(false)
  return (
    <Fragment>
      <Button block onClick={openModal}>
        <TextWidget token="SettingComponents.DataSourceSetter.configureDataSource" />
      </Button>
      <Modal
        title={<TextWidget token="SettingComponents.DataSourceSetter.configureDataSource" />}
        width="65%"
        styles={{ body: { padding: 10 } }}
        transitionName=""
        maskTransitionName=""
        open={modalOpen}
        onCancel={closeModal}
        onOk={() => {
          onChange(transformDataToValue(treeDataSource.dataSource))
          closeModal()
        }}
      >
        <div
          className={cls(prefix, className, `${prefix}-${theme}`, `${prefix}-layout`, hashId, cssVarCls)}
          style={props.style}
        >
          <div className={cls(`${prefix}-layout-item`, 'left')}>
            <TreePanel
              defaultOptionValue={defaultOptionValue as any}
              allowTree={allowTree}
              treeDataSource={treeDataSource}
            />
          </div>
          <div className={cls(`${prefix}-layout-item`, 'right')}>
            <DataSettingPanel allowExtendOption={allowExtendOption} treeDataSource={treeDataSource} effects={effects} />
          </div>
        </div>
      </Modal>
    </Fragment>
  )
})
