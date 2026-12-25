import { Keyframes } from '@ant-design/cssinjs'

import { genStyleHook } from '../../styling/genStyleHook'

const slideInRight = new Keyframes('drSlideInRight', {
  '0%': {
    transform: 'translateX(100%)',
  },
  '100%': {
    transform: 'translateX(0)',
  },
})

const slideOutRight = new Keyframes('drSlideOutRight', {
  '0%': {
    transform: 'translateX(0)',
  },
  '100%': {
    transform: 'translateX(100%)',
  },
})

/**
 * DrawerSetter 样式：沿用 components 包的 genStyleHook + Design Token 方案。
 * 保留 dr-drawer-setter* 语义类作为外部覆盖钩子。
 */
export const useDrawerSetterStyle = genStyleHook('DrawerSetter', token => {
  const { componentCls, colorBgContainer, colorBorderSecondary, colorText } = token
  return {
    [componentCls]: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      bottom: 0,
      background: colorBgContainer,
      zIndex: 10,
      display: 'flex',
      flexDirection: 'column',
      '&-enter': {
        animationDelay: '0ms',
        animationDuration: '0.25s',
        animationFillMode: 'forwards',
        animationName: slideInRight,
      },
      '&-exit': {
        animationDelay: '0ms',
        animationDuration: '0.25s',
        animationFillMode: 'forwards',
        animationName: slideOutRight,
      },
      [`${componentCls}-header`]: {
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
        flexGrow: 0,
        padding: '5px 10px',
        color: colorText,
        borderBottom: `1px solid ${colorBorderSecondary}`,
        cursor: 'pointer',
      },
      [`${componentCls}-header-text`]: {
        marginLeft: 4,
      },
      [`${componentCls}-body`]: {
        padding: '10px 20px',
        overflow: 'overlay',
        overflowX: 'hidden',
        flexGrow: 2,
      },
    },
  }
})
