import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook('array-base', token => {
  const { componentCls } = token
  return {
    [componentCls]: {
      '&-sort-handle': {
        cursor: 'move',
        color: '#888 !important',
      },

      '&-addition': {
        transition: 'all 0.25s ease-in-out',
      },
    },
  }
})
