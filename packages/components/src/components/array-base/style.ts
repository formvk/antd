import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook(
  'ArrayBase',
  token => {
    const { componentCls, sortHandleColor } = token
    return {
      [componentCls]: {
        '&-sort-handle': {
          cursor: 'move',
          color: `${sortHandleColor} !important`,
        },

        '&-addition': {
          transition: 'all 0.25s ease-in-out',
        },
      },
    }
  },
  () => ({
    sortHandleColor: '#888',
  })
)
