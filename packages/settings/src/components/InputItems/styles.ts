import { genStyleHook } from '../../styling/genStyleHook'

export const useInputItemsStyle = genStyleHook('InputItems', token => {
  const { componentCls, antCls, colorText } = token
  return {
    [componentCls]: {
      display: 'flex',
      flexWrap: 'wrap',
      marginLeft: -8,
      [`${componentCls}-item`]: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: 10,
        color: colorText,
        '&.vertical': {
          flexDirection: 'column',
          alignItems: 'flex-start',
          [`${componentCls}-item-controller`]: {
            width: '100%',
          },
        },
      },
      [`${componentCls}-item-icon`]: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 8px',
        flexShrink: 0,
        flexGrow: 0,
        color: colorText,
      },
      [`${componentCls}-item-controller`]: {
        minWidth: 0,
        flexShrink: 1,
        flexGrow: 1,
        [`${antCls}-radio-group`]: {
          display: 'flex',
          [`${antCls}-radio-button-wrapper`]: {
            flexGrow: 1,
            display: 'flex',
            justifyContent: 'center',
          },
        },
      },
    },
  }
})
