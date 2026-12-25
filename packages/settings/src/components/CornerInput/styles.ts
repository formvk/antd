import { genStyleHook } from '../../styling/genStyleHook'

export const useCornerInputStyle = genStyleHook('CornerInput', token => {
  const { componentCls, colorTextSecondary } = token
  return {
    [componentCls]: {
      display: 'flex',
      [`${componentCls}-column`]: {
        display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
        alignItems: 'center',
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
        color: colorTextSecondary,
        margin: 5,
        '&.active': {
          background: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2))',
        },
      },
    },
  }
})
