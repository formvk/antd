import { connect, mapProps, mapReadPretty } from '@formvk/react'
import { Cascader as AntdCascader } from 'antd'

import { mapLoadingSuffix } from '../../shared'
import { TextCascader } from '../preview-text'

export const Cascader: typeof AntdCascader = connect(
  AntdCascader,
  mapProps(
    {
      dataSource: 'options',
    },
    mapLoadingSuffix
  ),
  mapReadPretty(TextCascader)
)
