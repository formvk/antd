import { createStyles } from '../../styling/createStyles'

/**
 * 画布空态样式：从 playground/src/styles.css 的 .df-canvas-empty* 迁移并 token 化。
 * 保留 df-canvas-empty / df-canvas-empty-hints 语义类作为外部覆盖钩子。
 */
export const useCanvasEmptyStyles = /*@__PURE__*/ createStyles(({ token }) => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: token.marginSM,
    padding: '80px 24px',
    color: token.colorTextTertiary,
  },
  hints: {
    display: 'flex',
    flexDirection: 'column',
    gap: token.marginXXS,
    fontSize: token.fontSizeSM,
    textAlign: 'center',
  },
}))
