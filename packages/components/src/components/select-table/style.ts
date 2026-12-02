import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook(
  'SelectTable',
  token => {
    const { componentCls, searchMarginBottom } = token
    return {
      [componentCls]: {
        [`${componentCls}-search`]: {
          marginBottom: searchMarginBottom,
        },
      },
    }
  },
  token => ({
    searchMarginBottom: token.marginXS,
  })
)
