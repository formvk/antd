import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook(
  'ArrayTable',
  token => {
    const {
      componentCls,
      antCls,
      colorErrorBorder,
      fontSizeSM,
      colorBorder,
      colorBgContainer,
      helpBackgroundColor,
      helpBorderRadius,
      helpShadow,
      marginXXS,
    } = token
    const itemCls = `${antCls}-formvk-item`

    return {
      [componentCls]: {
        [`${componentCls}-pagination`]: {
          display: 'flex',
          justifyContent: 'center',

          [`${componentCls}-status-select.has-error`]: {
            [`${antCls}-select-selector`]: {
              borderColor: `${colorErrorBorder} !important`,
            },
          },
        },
        [`${antCls}-table`]: {
          td: {
            visibility: 'visible',
            [`${itemCls}:not(${itemCls}-feedback-layout-popover)`]: {
              marginBottom: '0 !important',

              [`${itemCls}-help`]: {
                position: 'absolute',
                fontSize: fontSizeSM,
                top: '100%',
                background: helpBackgroundColor,
                width: '100%',
                marginTop: 3,
                padding: 3,
                zIndex: 1,
                borderRadius: helpBorderRadius,
                boxShadow: helpShadow,
                animation: 'none',
                transform: 'translateY(0)',
                opacity: 1,
              },
            },
          },

          table: {
            overflow: 'hidden',
          },
        },

        [`${componentCls}-sort-helper`]: {
          background: colorBgContainer,
          border: `1px solid ${colorBorder}`,
          zIndex: 10,
        },

        [`${componentCls}-operations`]: {
          display: 'flex',
          alignItems: 'center',
          gap: marginXXS,
        },
      },
    }
  },
  token => ({
    helpBackgroundColor: token.colorBgBase,
    helpBorderRadius: 3,
    helpShadow: `0 0 10px ${token.colorBorder}`,
  })
)
