import type { GenerateStyle } from '../../../shared'
import { genStyleHook } from '../../../shared'

// Help 可脱离 FormItem 单独使用，这里只生成帮助信息自身的样式
export const genHelpStyle: GenerateStyle = token => {
  const {
    componentCls,
    helpColor,
    helpErrorColor,
    helpWarningColor,
    helpSuccessColor,
    controlHeightSM,
    motionDurationMid,
    motionEaseInOut,
    calc,
  } = token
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
      color: helpColor,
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
        lineHeight: calc(controlHeightSM).sub(2).equal(),
      },
    },

    [`${componentCls}-error-help`]: {
      color: `${helpErrorColor}  !important`,
    },

    [`${componentCls}-warning-help`]: {
      color: `${helpWarningColor} !important`,
    },

    [`${componentCls}-success-help`]: {
      color: `${helpSuccessColor} !important`,
    },
  }
}

export const useHelpStyle = genStyleHook(
  'FormHelp',
  token => genHelpStyle(token),
  token => ({
    helpColor: token.colorTextDescription,
    helpErrorColor: token.colorError,
    helpWarningColor: token.colorWarning,
    helpSuccessColor: token.colorSuccess,
  })
)
