import { connect, mapReadPretty } from '@formvk/react'
import { Slider as AntdSlider } from 'antd'

import { TextSlider } from '../preview-text'

export const Slider: typeof AntdSlider = connect(AntdSlider, mapReadPretty(TextSlider))
