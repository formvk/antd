import { genStyleHook } from '../../styling/genStyleHook'

export const usePositionInputStyle = genStyleHook('PositionInput', token => {
  const { componentCls, colorText } = token
  return {
    [componentCls]: {
      display: 'flex',
      flexDirection: 'column',
      [`${componentCls}-row`]: {
        display: 'flex',
        justifyContent: 'center',
      },
      [`${componentCls}-cell`]: {
        width: 26,
        height: 26,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        borderRadius: 3,
        color: colorText,
        margin: 5,
        '&.active': {
          background: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2))',
        },
      },
    },
  }
})
