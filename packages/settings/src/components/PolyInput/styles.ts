import { genStyleHook } from '../../styling/genStyleHook'

export const usePolyInputStyle = genStyleHook('PolyInput', token => {
  const { componentCls, antCls, colorBorderSecondary } = token
  return {
    [componentCls]: {
      display: 'flex',
      width: '100%',
      alignItems: 'center',
      [`${componentCls}-content`]: {
        flexGrow: 2,
        marginRight: 2,
        display: 'flex',
        [`${antCls}-select`]: {
          width: '100%',
        },
        [`${antCls}-input-number`]: {
          width: '100%',
        },
      },
      [`${componentCls}-controller`]: {
        border: `1px solid ${colorBorderSecondary}`,
        borderRadius: 2,
        cursor: 'pointer',
        padding: '0 8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 0,
      },
    },
  }
})
