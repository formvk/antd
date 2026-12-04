import type { GenerateStyle } from '../../../shared'

export const getAnimationStyle: GenerateStyle = token => {
  const { componentCls, motionDurationMid, motionEaseInOut } = token
  const duration = motionDurationMid ?? '0.2s'
  const easing = motionEaseInOut ?? 'cubic-bezier(0.645, 0.045, 0.355, 1)'

  return {
    [componentCls]: {
      // 帮助信息出现时 margin 同步过渡，避免反馈信息高度变化带来的跳动
      transition: `margin-bottom ${duration} ${easing}`,
    },
  }
}
