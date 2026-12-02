import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook(
  'FormButtonGroup',
  token => {
    const { componentCls, antCls, colorBorder, stickyPadding } = token
    return {
      [componentCls]: {
        '&-sticky': {
          padding: stickyPadding,
          borderTop: `1px solid ${colorBorder}`,
          zIndex: 999,

          [`${componentCls}-sticky-inner`]: {
            display: 'flex',
            [`${antCls}-formvk-item`]: {
              flex: 2,
            },
          },
        },
      },
    }
  },
  () => ({
    stickyPadding: '10px 0',
  })
)
