import { LoadingOutlined } from '@ant-design/icons'
import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { AutoComplete as AntdAutoComplete } from 'antd'
import type { AutoCompleteProps } from 'antd/es/auto-complete'

import { TextInput } from '../preview-text'

export const AutoComplete: ReactFC<AutoCompleteProps> = connect(
  AntdAutoComplete,
  mapProps(
    {
      dataSource: 'options',
    },
    (props, field) => {
      return {
        ...props,
        suffix: (field as any)?.loading || (field as any)?.validating ? <LoadingOutlined /> : props.suffix,
      }
    }
  ),
  mapReadPretty(TextInput)
)
