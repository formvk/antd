import type { GenerateStyle } from '../../../shared'
import { genStyleHook } from '../../../shared'

// Help 可脱离 FormItem 单独使用，这里只生成帮助信息自身的样式
export const genHelpStyle: GenerateStyle = token => {
  const { componentCls, colorError, colorSuccess, colorWarning, controlHeightSM, motionDurationMid, motionEaseInOut } =
    token
  const helpCls = `${componentCls}-help`
  const duration = motionDurationMid ?? '0.2s'
  const easing = motionEaseInOut ?? 'cubic-bezier(0.645, 0.045, 0.355, 1)'

  return {
    [helpCls]: {
      display: 'grid',
      gridTemplateRows: '0fr',
      opacity: 0,
      transform: 'translateY(-5px)',
      pointerEvents: 'none',
      clear: 'both',
      color: 'rgba(0, 0, 0, 0.45)',
      paddingTop: 0,
      transition: `grid-template-rows ${duration} ${easing}, opacity ${duration} ${easing}, transform ${duration} ${easing}, color 0.3s ${easing}`,

      '&-open': {
        gridTemplateRows: '1fr',
        opacity: 1,
        transform: 'translateY(0)',
        pointerEvents: 'auto',
      },

      '&-content': {
        minWidth: 0,
        minHeight: 0,
        overflow: 'hidden',
        lineHeight: `${controlHeightSM - 2}px`,
      },
    },

    [`${componentCls}-error-help`]: {
      color: `${colorError}  !important`,
    },

    [`${componentCls}-warning-help`]: {
      color: `${colorWarning} !important`,
    },

    [`${componentCls}-success-help`]: {
      color: `${colorSuccess} !important`,
    },
  }
}

export const useHelpStyle = genStyleHook('FormHelp', token => genHelpStyle(token))
