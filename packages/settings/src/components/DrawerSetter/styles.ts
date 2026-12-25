import { Keyframes } from '@ant-design/cssinjs'

import { createStyles } from '../../styling/createStyles'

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
 * DrawerSetter 样式：从 styles.less 迁移到 cssinjs，并将 animate.css 滑入/滑出动画改为 Keyframes。
 * 保留 dr-drawer-setter* 语义类作为外部覆盖钩子。
 */
export const useDrawerSetterStyles = createStyles(() => ({
  root: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    bottom: 0,
    background: 'var(--dr-bg-surface, #ffffff)',
    zIndex: 10,
    display: 'flex',
    flexDirection: 'column',
  },
  enter: {
    animationDelay: '0ms',
    animationDuration: '0.25s',
    animationFillMode: 'forwards',
    animationName: slideInRight,
  },
  exit: {
    animationDelay: '0ms',
    animationDuration: '0.25s',
    animationFillMode: 'forwards',
    animationName: slideOutRight,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
    flexGrow: 0,
    padding: '5px 10px',
    color: '#333',
    borderBottom: '1px solid #f5f5f5',
    cursor: 'pointer',
  },
  headerText: {
    marginLeft: 4,
  },
  body: {
    padding: '10px 20px',
    overflow: 'overlay',
    overflowX: 'hidden',
    flexGrow: 2,
  },
}))
