import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Segmented as AntdSegmented } from 'antd'
import type { SegmentedProps } from 'antd/es/segmented'

import { TextSelect } from '../preview-text'

// 作为表单字段时 options 由 Schema enum / dataSource 注入，类型上放宽为可选
export type ISegmentedProps = Omit<SegmentedProps, 'options'> & {
  options?: SegmentedProps['options']
}

export const Segmented: ReactFC<ISegmentedProps> = connect(
  AntdSegmented as unknown as ReactFC<ISegmentedProps>,
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(TextSelect)
)
