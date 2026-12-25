import { genStyleHook } from '../../styling/genStyleHook'

export const useFlexStyleSetterStyle = genStyleHook('FlexStyleSetter', token => {
  const { componentCls, antCls, colorFillAlter } = token
  return {
    [componentCls]: {
      '.dr-input-items': {
        marginTop: -10,
        marginLeft: -10,
        marginRight: -10,
        marginBottom: 10,
        padding: '10px 10px 0 10px',
        backgroundColor: colorFillAlter,
        [`${antCls}-radio-group`]: {
          display: 'flex',
          width: '100%',
          [`${antCls}-radio-button-wrapper`]: {
            flexGrow: 1,
            display: 'flex',
            justifyContent: 'center',
            padding: 0,
          },
        },
      },
    },
  }
})
