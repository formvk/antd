import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook('preview-text', token => {
  const { componentCls, antCls, fontSize, marginXS } = token
  return [
    {
      [componentCls]: {
        fontSize,

        // antd v6 的 Tag 不再自带外边距，多选阅读态需要自行补齐间距
        [`${antCls}-tag:not(:last-child)`]: {
          marginInlineEnd: marginXS,
        },
      },
    },
  ]
})
