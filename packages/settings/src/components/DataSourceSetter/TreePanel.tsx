import { usePrefix, TextWidget, IconWidget } from '@formvk/designable-react'
import { observer } from '@formvk/reactive-react'
import { uid } from '@formvk/shared'
import { Tree, Button } from 'antd'
import type { TreeProps } from 'antd'
import cls from 'classnames'
import { Fragment } from 'react'

import { GlobalRegistry } from '../../compat/GlobalRegistry'
import { Header } from './Header'
import { traverseTree } from './shared'
import { useDataSourceSetterStyles } from './styles'
import { Title } from './Title'
import type { ITreeDataSource, INodeItem } from './types'

const limitTreeDrag = ({ dropPosition }: { dropPosition: number }) => {
  if (dropPosition === 0) {
    return false
  }
  return true
}

export interface ITreePanelProps {
  treeDataSource: ITreeDataSource
  allowTree: boolean
  defaultOptionValue: {
    label: string
    value: any
  }[]
}

export const TreePanel = observer<ITreePanelProps>(props => {
  const prefix = usePrefix('data-source-setter')
  const { styles } = useDataSourceSetterStyles()
  const dropHandler = (info: Parameters<Required<TreeProps>['onDrop']>[0]) => {
    const dropKey = info.node?.key
    const dragKey = info.dragNode?.key
    const dropPos = info.node.pos.split('-')
    const dropPosition = info.dropPosition - Number(dropPos[dropPos.length - 1])
    const data = [...props.treeDataSource.dataSource]
    // Find dragObject
    let dragObj: INodeItem = {
      key: '',
    }
    traverseTree(data, (item, index, arr) => {
      if (arr[index].key === dragKey) {
        arr.splice(index, 1)
        dragObj = item
      }
    })
    if (!info.dropToGap) {
      traverseTree(data, item => {
        if (item.key === dropKey) {
          item.children = item.children || []
          item.children.unshift(dragObj)
        }
      })
    } else if ((info.node.children || []).length > 0 && info.node.expanded && dropPosition === 1) {
      traverseTree(data, item => {
        if (item.key === dropKey) {
          item.children = item.children || []
          item.children.unshift(dragObj)
        }
      })
    } else {
      let ar: any[] = []
      let i = 0
      traverseTree(data, (item, index, arr) => {
        if (item.key === dropKey) {
          ar = arr
          i = index
        }
      })
      if (dropPosition === -1) {
        ar.splice(i, 0, dragObj)
      } else {
        ar.splice(i + 1, 0, dragObj)
      }
    }
    props.treeDataSource.dataSource = data
  }
  return (
    <Fragment>
      <Header
        title={<TextWidget token="SettingComponents.DataSourceSetter.dataSourceTree" />}
        extra={
          <Button
            type="text"
            onClick={() => {
              const uuid = uid()
              const dataSource = props.treeDataSource.dataSource
              const initialKeyValuePairs = props.defaultOptionValue?.map(item => ({ ...item })) || [
                {
                  label: 'label',
                  value: `${GlobalRegistry.getDesignerMessage(
                    `SettingComponents.DataSourceSetter.item`
                  )} ${dataSource.length + 1}`,
                },
                { label: 'value', value: uuid },
              ]
              props.treeDataSource.dataSource = dataSource.concat({
                key: uuid,
                duplicateKey: uuid,
                map: initialKeyValuePairs,
                children: [],
              })
            }}
            icon={<IconWidget infer="Add" />}
          >
            <TextWidget token="SettingComponents.DataSourceSetter.addNode" />
          </Button>
        }
      />
      <div className={cls(prefix + '-layout-item-content', styles.layoutItemContent)}>
        <Tree
          blockNode
          draggable={true}
          allowDrop={props.allowTree ? () => true : limitTreeDrag}
          defaultExpandAll
          defaultExpandParent
          autoExpandParent
          showLine={{ showLeafIcon: false }}
          treeData={props.treeDataSource.dataSource}
          onDragEnter={() => {}}
          onDrop={dropHandler}
          titleRender={(titleProps: INodeItem) => {
            return <Title {...titleProps} treeDataSource={props.treeDataSource} />
          }}
          onSelect={selectedKeys => {
            if (selectedKeys[0]) {
              props.treeDataSource.selectedKey = selectedKeys[0].toString()
            }
          }}
        />
      </div>
    </Fragment>
  )
})
