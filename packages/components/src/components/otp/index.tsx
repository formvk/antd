import { connect, mapReadPretty } from '@formvk/react'
import { Input as AntdInput } from 'antd'

import { TextInput } from '../preview-text'

export const OTP: typeof AntdInput.OTP = connect(AntdInput.OTP, mapReadPretty(TextInput))
