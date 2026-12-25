import { genStyleHook } from '../../styling/genStyleHook'

/**
 * 画布空态样式：沿用 components 包的 genStyleHook + Design Token 方案。
 * 保留 df-canvas-empty / df-canvas-empty-hints 语义类作为外部覆盖钩子。
 */
export const useCanvasEmptyStyle = /*#__PURE__*/ genStyleHook('CanvasEmpty', token => {
  const { componentCls, fontSizeSM, colorTextTertiary, marginSM, marginXXS } = token
  return {
    [componentCls]: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: marginSM,
      padding: '80px 24px',
      color: colorTextTertiary,
      [`${componentCls}-hints`]: {
        display: 'flex',
        flexDirection: 'column',
        gap: marginXXS,
        fontSize: fontSizeSM,
        textAlign: 'center',
      },
    },
  }
})
