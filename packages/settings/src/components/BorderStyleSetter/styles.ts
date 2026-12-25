import type { CSSInterpolation } from '@ant-design/cssinjs'

import { genStyleHook } from '../../styling/genStyleHook'

const createLineStyle = (borderStyle: string): CSSInterpolation => ({
  position: 'relative',
  width: '100%',
  height: '100%',
  display: 'block',
  '&::after': {
    position: 'absolute',
    top: '50%',
    left: 0,
    display: 'block',
    content: '""',
    height: 0,
    width: '100%',
    borderTop: `2px ${borderStyle} currentColor`,
    transform: 'translateY(-50%)',
  },
})

export const useBorderStyleSetterStyle = genStyleHook('BorderStyleSetter', token => {
  const { componentCls } = token
  return {
    [componentCls]: {
      display: 'flex',
      [`${componentCls}-position`]: {
        marginLeft: -10,
      },
      [`${componentCls}-input`]: {
        height: 110,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        marginBottom: 10,
      },
    },
    '.border-style-solid-line': createLineStyle('solid'),
    '.border-style-dashed-line': createLineStyle('dashed'),
    '.border-style-dotted-line': createLineStyle('dotted'),
  }
})
