import { genStyleHook } from '../../styling/genStyleHook'

export const useDisplayStyleSetterStyle = genStyleHook('DisplayStyleSetter', token => {
  const { componentCls, antCls } = token
  return {
    [componentCls]: {
      [`${componentCls}-radio`]: {
        display: 'flex !important',
        width: '100%',
        [`${antCls}-radio-button-wrapper`]: {
          flexGrow: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 0,
        },
      },
    },
  }
})
