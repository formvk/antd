import { genStyleHook } from '../../styling/genStyleHook'

export const useFoldItemStyle = genStyleHook('FoldItem', token => {
  const { componentCls, antCls, colorFillAlter } = token
  return {
    [componentCls]: {
      [`${antCls}-formvk-item-label-content`]: {
        overflow: 'visible',
      },
      [`${componentCls}-base`]: {
        cursor: 'pointer',
      },
      [`${componentCls}-title`]: {
        display: 'flex',
        alignItems: 'center',
        marginLeft: -10,
        cursor: 'pointer',
        '.dr-icon': {
          transform: 'translateX(-3px)',
          svg: {
            transition: 'all 0.15s ease-in-out',
            transform: 'rotate(-90deg)',
          },
        },
        '&.expand': {
          '.dr-icon svg': {
            transform: 'rotate(0deg)',
          },
        },
      },
      [`${componentCls}-extra`]: {
        marginTop: -10,
        marginLeft: -10,
        marginRight: -10,
        marginBottom: 10,
        padding: '10px 10px 0 10px',
        backgroundColor: colorFillAlter,
      },
    },
  }
})
