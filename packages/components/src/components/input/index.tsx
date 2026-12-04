import { connect, mapProps, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Input as AntdInput } from 'antd'
import type { InputProps } from 'antd/es/input'

import { mapLoadingSuffix } from '../../shared'
import { TextInput } from '../preview-text'

const InternalInput: ReactFC<InputProps> = connect(AntdInput, mapProps(mapLoadingSuffix), mapReadPretty(TextInput))
export const TextArea = connect(AntdInput.TextArea, mapReadPretty(TextInput))

export const Input = InternalInput
