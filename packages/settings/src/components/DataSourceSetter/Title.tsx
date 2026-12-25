import { IconWidget, TextWidget, usePrefix } from '@formvk/designable-react'
import { observer } from '@formvk/reactive-react'
import { clone, toArr } from '@formvk/shared'
import cls from 'classnames'

import { traverseTree } from './shared'
import { useDataSourceSetterStyles } from './styles'
import type { INodeItem, ITreeDataSource } from './types'

export interface ITitleProps extends INodeItem {
  treeDataSource: ITreeDataSource
}

export const Title = observer<ITitleProps>(props => {
  const prefix = usePrefix('data-source-setter-node-title')
  const { styles } = useDataSourceSetterStyles()
  const getTitleValue = (dataSource: { label: string; value: any }[]) => {
    const optionalKeys = ['label', 'title', 'header']
    let nodeTitle: string | undefined
    optionalKeys.some(key => {
      const title = toArr(dataSource).find(item => item.label === key)?.value
      if (title !== undefined) {
        nodeTitle = title
        return true
      }
      return false
    })
    if (nodeTitle === undefined) {
      toArr(dataSource || []).some(item => {
        if (item.value && typeof item.value === 'string') {
          nodeTitle = item.value
          return true
        }
        return false
      })
    }
    return nodeTitle
  }

  const renderTitle = (dataSource: { label: string; value: any }[]) => {
    const nodeTitle = getTitleValue(dataSource)
    if (nodeTitle === undefined) return <TextWidget token="SettingComponents.DataSourceSetter.defaultTitle" />
    else return nodeTitle + ''
  }

  return (
    <div className={cls(prefix, styles.nodeTitle)}>
      <span style={{ marginRight: '5px' }}>{renderTitle(props?.map || [])}</span>
      <IconWidget
        className={cls(prefix + '-icon', styles.nodeTitleIcon)}
        infer="Remove"
        onClick={() => {
          const newDataSource = clone(props?.treeDataSource?.dataSource)
          traverseTree(newDataSource || [], (_dataItem, i, data) => {
            if (data[i].key === props.duplicateKey) toArr(data).splice(i, 1)
          })
          props.treeDataSource.dataSource = newDataSource
        }}
      />
    </div>
  )
})
