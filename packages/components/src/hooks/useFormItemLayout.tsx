import { QuestionCircleOutlined } from '@ant-design/icons'

import type { IFormItemProps } from '../components/form-item/types'
import { mergeFormClassNames, mergeFormStyles } from '../components/form-layout/semantic'
import { useFormLayout } from './useFormLayout'

export const useFormItemLayout = (props: IFormItemProps) => {
  const layout = useFormLayout()
  const layoutType = props.layout ?? layout.layout ?? 'horizontal'
  return {
    ...props,
    classNames: mergeFormClassNames(layout.classNames, props.classNames),
    styles: mergeFormStyles(layout.styles, props.styles),
    layout: layoutType,
    colon: props.colon ?? layout.colon,
    labelAlign:
      layoutType === 'vertical' ? (props.labelAlign ?? 'left') : (props.labelAlign ?? layout.labelAlign ?? 'right'),
    labelWrap: props.labelWrap ?? layout.labelWrap,
    labelWidth: props.labelWidth ?? layout.labelWidth,
    wrapperWidth: props.wrapperWidth ?? layout.wrapperWidth,
    labelCol: props.labelCol ?? layout.labelCol,
    wrapperCol: props.wrapperCol ?? layout.wrapperCol,
    wrapperAlign: props.wrapperAlign ?? layout.wrapperAlign,
    wrapperWrap: props.wrapperWrap ?? layout.wrapperWrap,
    fullness: props.fullness ?? layout.fullness,
    size: props.size ?? layout.size,
    requiredMark: props.requiredMark ?? layout.requiredMark,
    variant: props.variant ?? layout.variant,
    inset: props.inset ?? layout.inset,
    asterisk: props.asterisk,
    bordered: props.bordered ?? layout.bordered,
    feedbackIcon: props.feedbackIcon,
    feedbackLayout: props.feedbackLayout ?? layout.feedbackLayout ?? 'loose',
    tooltipLayout: props.tooltipLayout ?? layout.tooltipLayout ?? 'icon',
    tooltipIcon: props.tooltipIcon ?? layout.tooltipIcon ?? <QuestionCircleOutlined />,
  }
}
