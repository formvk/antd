import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Mentions as AntdMentions } from 'antd'
import type { MentionsProps } from 'antd/es/mentions'

import { TextInput } from '../preview-text'

export const Mentions: ReactFC<MentionsProps> = connect(
  AntdMentions,
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(TextInput)
)
