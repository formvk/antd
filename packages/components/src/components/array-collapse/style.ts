import { genStyleHook } from '../../shared'
export const useStyle = genStyleHook(
  'ArrayCollapse',
  token => {
    const { componentCls, itemMarginBottom } = token
    return {
      [componentCls]: {
        '&-item': {
          marginBottom: `${itemMarginBottom} !important`,
        },
      },
    }
  },
  () => ({
    itemMarginBottom: 10,
  })
)
