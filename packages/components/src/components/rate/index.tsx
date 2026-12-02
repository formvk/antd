import { connect, mapReadPretty } from '@formvk/react'
import { Rate as AntdRate } from 'antd'

import { TextRate } from '../preview-text'

export const Rate: typeof AntdRate = connect(AntdRate, mapReadPretty(TextRate))
