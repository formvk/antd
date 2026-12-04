import { connect, mapProps, mapReadPretty } from '@formvk/react'
import { TreeSelect as AntdTreeSelect } from 'antd'

import { mapLoadingSuffix } from '../../shared'
import { TextTreeSelect } from '../preview-text'

export const TreeSelect: typeof AntdTreeSelect = connect(
  AntdTreeSelect,
  mapProps(
    {
      dataSource: 'treeData',
    },
    mapLoadingSuffix
  ),
  mapReadPretty(TextTreeSelect)
)
