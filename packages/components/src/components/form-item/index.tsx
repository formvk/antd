import { CheckCircleOutlined, CloseCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons'
import { isVoidField } from '@formvk/core'
import { connect, mapProps } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { ConfigProvider, Popover, Tooltip } from 'antd'
import { useLocale } from 'antd/es/locale'
import cls from 'classnames'
import { useState } from 'react'
import type { CSSProperties, FC, PropsWithChildren, ReactNode } from 'react'

import { pickDataProps, usePrefixCls } from '../../shared'
import { FormLayoutShallowContext } from '../form-layout'
import { Help } from './Help'
import { useFormItemLayout, useOverflow } from './hooks'
import { useStyle } from './style'
import type { IFormItemProps } from './types'

export * from './hooks'
export type { IHelpProps } from './Help'
export * from './types'

const ICON_MAP = {
  error: <CloseCircleOutlined />,
  success: <CheckCircleOutlined />,
  warning: <ExclamationCircleOutlined />,
} as const

// 空布局对象保持模块级引用稳定，避免每次渲染构造新的 context value
const EMPTY_LAYOUT = {}

export const BaseItem: FC<PropsWithChildren<IFormItemProps>> = ({ children, ...props }) => {
  const [active, setActive] = useState(false)
  const [formLocale] = useLocale('Form')
  const formLayout = useFormItemLayout(props)
  const { containerRef, contentRef, overflow } = useOverflow<HTMLDivElement, HTMLSpanElement>()
  const {
    label,
    style,
    layout,
    colon = true,
    addonBefore,
    addonAfter,
    asterisk,
    feedbackStatus,
    extra,
    feedbackText,
    fullness,
    feedbackLayout,
    feedbackIcon,
    getPopupContainer,
    inset,
    bordered = true,
    labelWidth,
    wrapperWidth,
    labelCol,
    wrapperCol,
    labelAlign,
    wrapperAlign = 'left',
    size,
    requiredMark,
    variant,
    labelWrap,
    wrapperWrap,
    tooltipLayout,
    tooltip,
    tooltipIcon,
  } = formLayout
  const labelStyle = { ...formLayout.labelStyle }
  const wrapperStyle = { ...formLayout.wrapperStyle }
  const prefixCls = usePrefixCls('formvk-item', props)
  const [wrapSSR, hashId] = useStyle(prefixCls)
  // 固定宽度
  let enableCol = false
  if (labelWidth || wrapperWidth) {
    if (labelWidth) {
      labelStyle.width = labelWidth === 'auto' ? undefined : labelWidth
      labelStyle.maxWidth = labelWidth === 'auto' ? undefined : labelWidth
    }
    if (wrapperWidth) {
      wrapperStyle.width = wrapperWidth === 'auto' ? undefined : wrapperWidth
      wrapperStyle.maxWidth = wrapperWidth === 'auto' ? undefined : wrapperWidth
    }
    // 栅格模式
  }
  if (labelCol || wrapperCol) {
    if (!labelStyle.width && !wrapperStyle.width && layout !== 'vertical') {
      enableCol = true
    }
  }

  const formatChildren =
    feedbackLayout === 'popover' ? (
      <Popover
        autoAdjustOverflow
        classNames={{ root: `${prefixCls}-popover` }}
        placement="top"
        content={
          <div
            className={cls({
              [`${prefixCls}-${feedbackStatus}-help`]: !!feedbackStatus,
              [`${prefixCls}-help`]: true,
            })}
          >
            {feedbackStatus ? (ICON_MAP as Record<string, ReactNode>)[feedbackStatus] : null} {feedbackText}
          </div>
        }
        open={!!feedbackText}
        getPopupContainer={getPopupContainer}
      >
        {children}
      </Popover>
    ) : (
      children
    )

  const gridStyles: CSSProperties = {}

  const getOverflowTooltip = () => {
    if (overflow) {
      return (
        <div>
          <div>{label}</div>
          <div>{tooltip}</div>
        </div>
      )
    }
    return tooltip
  }

  const renderLabelText = () => {
    const mergedRequiredMark = requiredMark === undefined ? true : requiredMark
    const isCustomRequiredMark = typeof mergedRequiredMark === 'function'
    const showAsterisk = asterisk && mergedRequiredMark !== false && mergedRequiredMark !== 'optional'
    const labelChildren = (
      <div className={`${prefixCls}-label-content`} ref={containerRef}>
        <span ref={contentRef}>
          {!isCustomRequiredMark && showAsterisk && <span className={`${prefixCls}-asterisk`}>{'*'}</span>}
          <label>
            {isCustomRequiredMark ? mergedRequiredMark(label, { required: !!asterisk }) : label}
            {mergedRequiredMark === 'optional' && !asterisk && (
              <span className={`${prefixCls}-optional`}>{formLocale?.optional || '(optional)'}</span>
            )}
          </label>
        </span>
      </div>
    )

    if ((tooltipLayout === 'text' && tooltip) || overflow) {
      return (
        <Tooltip placement="top" title={getOverflowTooltip()}>
          {labelChildren}
        </Tooltip>
      )
    }
    return labelChildren
  }

  const renderTooltipIcon = () => {
    if (tooltip && tooltipLayout === 'icon' && !overflow) {
      return (
        <span className={`${prefixCls}-label-tooltip-icon`}>
          <Tooltip placement="top" title={tooltip}>
            {tooltipIcon}
          </Tooltip>
        </span>
      )
    }
  }

  const renderLabel = () => {
    if (!label) return null
    return (
      <div
        className={cls({
          [`${prefixCls}-label`]: true,
          [`${prefixCls}-label-tooltip`]: (tooltip && tooltipLayout === 'text') || overflow,
          [`${prefixCls}-item-col-${labelCol}`]: enableCol && !!labelCol,
        })}
        style={labelStyle}
      >
        {renderLabelText()}
        {renderTooltipIcon()}
        {label !== ' ' && <span className={`${prefixCls}-colon`}>{colon ? ':' : ''}</span>}
      </div>
    )
  }

  return wrapSSR(
    <div
      {...pickDataProps(props)}
      data-formvk-item
      style={{
        ...style,
        ...gridStyles,
      }}
      data-grid-span={props.gridSpan}
      className={cls(
        props.className,
        {
          [`${prefixCls}`]: true,
          [`${prefixCls}-layout-${layout}`]: true,
          [`${prefixCls}-${feedbackStatus}`]: !!feedbackStatus,
          [`${prefixCls}-feedback-has-text`]: !!feedbackText,
          [`${prefixCls}-size-${size}`]: !!size,
          [`${prefixCls}-feedback-layout-${feedbackLayout}`]: !!feedbackLayout,
          [`${prefixCls}-fullness`]: !!fullness || !!inset || !!feedbackIcon,
          [`${prefixCls}-inset`]: !!inset,
          [`${prefixCls}-active`]: active,
          [`${prefixCls}-inset-active`]: !!inset && active,
          [`${prefixCls}-label-align-${labelAlign}`]: true,
          [`${prefixCls}-control-align-${wrapperAlign}`]: true,
          [`${prefixCls}-label-wrap`]: !!labelWrap,
          [`${prefixCls}-control-wrap`]: !!wrapperWrap,
          [`${prefixCls}-bordered-none`]: bordered === false || !!inset || !!feedbackIcon,
        },
        hashId
      )}
      onFocus={() => {
        if (feedbackIcon || inset) {
          setActive(true)
        }
      }}
      onBlur={() => {
        if (feedbackIcon || inset) {
          setActive(false)
        }
      }}
    >
      {renderLabel()}
      <div
        className={cls({
          [`${prefixCls}-control`]: true,
          [`${prefixCls}-item-col-${wrapperCol}`]: enableCol && !!wrapperCol && label,
        })}
      >
        <div className={cls(`${prefixCls}-control-content`)}>
          {addonBefore && <div className={cls(`${prefixCls}-addon-before`)}>{addonBefore}</div>}
          <div
            style={wrapperStyle}
            className={cls({
              [`${prefixCls}-control-content-component`]: true,
              [`${prefixCls}-control-content-component-has-feedback-icon`]: !!feedbackIcon,
            })}
          >
            <ConfigProvider variant={variant}>
              <FormLayoutShallowContext.Provider value={EMPTY_LAYOUT}>
                {formatChildren}
              </FormLayoutShallowContext.Provider>
            </ConfigProvider>
            {feedbackIcon && <div className={cls(`${prefixCls}-feedback-icon`)}>{feedbackIcon}</div>}
          </div>
          {addonAfter && <div className={cls(`${prefixCls}-addon-after`)}>{addonAfter}</div>}
        </div>
        {feedbackLayout !== 'popover' && feedbackLayout !== 'none' && (
          <Help prefixCls={prefixCls} status={feedbackStatus} text={feedbackText} />
        )}
        {extra && <div className={cls(`${prefixCls}-extra`)}>{extra}</div>}
      </div>
    </div>
  )
}

// 适配
const InnerFormItem: ReactFC<IFormItemProps> = connect(
  BaseItem,
  mapProps((props, field) => {
    if (isVoidField(field))
      return {
        label: field.title || props.label,
        asterisk: props.asterisk,
        extra: props.extra || field.description,
      }
    if (!field) return props
    const takeFeedbackStatus = () => {
      if (field.validating) return 'pending'
      return field.decoratorProps.feedbackStatus || field.validateStatus
    }
    const takeMessage = () => {
      const split = (messages: any[]) => {
        return messages.reduce((buf, text, index) => {
          if (!text) return buf
          return index < messages.length - 1 ? buf.concat([text, ', ']) : buf.concat([text])
        }, [])
      }
      if (field.validating) return
      if (props.feedbackText) return props.feedbackText
      if (field.selfErrors.length) return split(field.selfErrors)
      if (field.selfWarnings.length) return split(field.selfWarnings)
      if (field.selfSuccesses.length) return split(field.selfSuccesses)
    }
    const takeAsterisk = () => {
      if ('asterisk' in props) {
        return props.asterisk
      }
      if (field.required && field.pattern !== 'readPretty') {
        return true
      }
      return false
    }
    return {
      label: props.label || field.title,
      feedbackStatus: takeFeedbackStatus(),
      feedbackText: takeMessage(),
      asterisk: takeAsterisk(),
      extra: props.extra || field.description,
    }
  })
)

// Help 同时作为静态属性暴露，便于自定义组件复用标准错误提示与 scrollToFirstError 定位
export const FormItem = Object.assign(InnerFormItem, { Help })
