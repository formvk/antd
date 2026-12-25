import { genStyleHook } from '../../styling/genStyleHook'

export const useCollapseItemStyle = genStyleHook('CollapseItem', token => {
  const { componentCls, colorBorderSecondary, colorFillAlter, colorTextTertiary } = token
  return {
    [componentCls]: {
      flexWrap: 'wrap',
      '&.expand': {
        [`${componentCls}-content`]: {
          display: 'block',
        },
        [`${componentCls}-header-expand`]: {
          transform: 'rotate(0)',
        },
      },
      [`${componentCls}-header`]: {
        display: 'flex',
        alignItems: 'center',
        padding: '5px 20px',
        margin: '-1px -20px 0 -20px',
        color: colorTextTertiary,
        borderTop: `1px solid ${colorBorderSecondary}`,
        borderBottom: `1px solid ${colorBorderSecondary}`,
        backgroundColor: colorFillAlter,
        cursor: 'pointer',
        transition: 'all 0.25s ease-in-out',
        fontSize: 13,
      },
      [`${componentCls}-header-expand`]: {
        marginLeft: -13,
        transform: 'rotate(-90deg)',
        fontSize: 12,
        transition: 'all 0.15s ease-in-out',
        marginRight: 3,
      },
      [`${componentCls}-content`]: {
        display: 'none',
        width: '100%',
        paddingTop: 4,
        '& > div:last-child': {
          borderBottom: 'none !important',
        },
      },
    },
  }
})
