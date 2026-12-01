import { connect, mapProps, mapReadPretty } from '@formvk/react'
import { Segmented as AntdSegmented } from 'antd'

import { TextSelect } from '../preview-text'

export const Segmented: typeof AntdSegmented = connect(
  AntdSegmented,
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(TextSelect)
)
