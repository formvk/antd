import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { AutoComplete as AntdAutoComplete } from 'antd'
import type { AutoCompleteProps } from 'antd/es/auto-complete'

import { mapLoadingSuffix } from '../../shared'
import { TextInput } from '../preview-text'

export const AutoComplete: ReactFC<AutoCompleteProps> = connect(
  AntdAutoComplete,
  mapProps(
    {
      dataSource: 'options',
    },
    mapLoadingSuffix
  ),
  mapReadPretty(TextInput)
)
