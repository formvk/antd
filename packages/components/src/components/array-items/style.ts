import { genStyleHook } from '../../shared'
export const useStyle = genStyleHook(
  'ArrayItems',
  token => {
    const { componentCls, antCls, colorBgBase, fontSizeSM, colorBorder, colorText, itemMarginBottom, itemPadding } =
      token

    const itemCls = `${antCls}-formvk-item`
    return {
      [componentCls]: {
        [`${componentCls}-item-inner`]: {
          visibility: 'visible',
        },

        '&-item': {
          zIndex: 100000,
        },

        '&-card': {
          display: 'flex',
          border: `1px solid ${colorBorder}`,
          marginBottom: itemMarginBottom,
          padding: itemPadding,
          background: colorBgBase,
          justifyContent: 'space-between',
          color: colorText,

          [`${itemCls}:not(${itemCls}-feedback-layout-popover)`]: {
            marginBottom: '0 !important',

            [`${itemCls}-help`]: {
              position: 'absolute',
              fontSize: fontSizeSM,
              top: '100%',
              background: colorBgBase,
              width: '100%',
              marginTop: 3,
              padding: 3,
              zIndex: 1,
              borderRadius: 3,
              boxShadow: `0 0 10px ${colorBorder}`,
            },
          },
        },

        '&-divide': {
          display: 'flex',
          borderBottom: `1px solid ${colorBorder}`,
          padding: '10px 0',
          justifyContent: 'space-between',

          [`${itemCls}:not(${itemCls}-feedback-layout-popover)`]: {
            marginBottom: '0 !important',

            [`${itemCls}-help`]: {
              position: 'absolute',
              fontSize: fontSizeSM,
              top: '100%',
              background: colorBgBase,
              width: '100%',
              marginTop: 3,
              padding: 3,
              zIndex: 1,
              borderRadius: 3,
              boxShadow: `0 0 10px ${colorBorder}`,
            },
          },
        },
      },
    }
  },
  () => ({
    itemMarginBottom: 10,
    itemPadding: '3px 6px',
  })
)
