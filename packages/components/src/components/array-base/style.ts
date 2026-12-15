import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook(
  'ArrayBase',
  token => {
    const { componentCls, sortHandleColor, actionPadding } = token
    // Copy / Remove / MoveUp / MoveDown 共用的紧凑文本按钮样式，需覆盖 antd Button 的默认内边距
    const actionStyle = {
      padding: `${actionPadding} !important`,
      width: 'auto !important',
      height: 'auto !important',
    }
    return {
      [componentCls]: {
        '&-sort-handle': {
          cursor: 'move',
          color: `${sortHandleColor} !important`,
        },

        '&-addition': {
          transition: 'all 0.25s ease-in-out',
        },

        '&-copy': { ...actionStyle },
        '&-remove': { ...actionStyle },
        '&-move-up': { ...actionStyle },
        '&-move-down': { ...actionStyle },
      },
    }
  },
  () => ({
    sortHandleColor: '#888',
    actionPadding: '0 0 0 6px',
  })
)
