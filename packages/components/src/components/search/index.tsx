import { connect, mapReadPretty } from '@formvk/react'
import { Input as AntdInput } from 'antd'

import { TextInput } from '../preview-text'

export const Search: typeof AntdInput.Search = connect(AntdInput.Search, mapReadPretty(TextInput))
