import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook(
  'ArrayCards',
  token => {
    const { componentCls, antCls, itemMarginBottom } = token
    const arrayBase = `${antCls}-formvk-array-base`
    return {
      [componentCls]: {
        '&-item': {
          marginBottom: `${itemMarginBottom} !important`,
        },

        [`${arrayBase}-copy`]: {
          marginInlineStart: 6,
        },
      },
    }
  },
  () => ({
    itemMarginBottom: 10,
  })
)
