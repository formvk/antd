import type { CSSProperties } from 'react'

import type { GenerateStyle } from '../../../shared'

export const genOtherStyle: GenerateStyle = token => {
  const {
    componentCls,
    colorError,
    colorWarningBg,
    colorWarning,
    colorBorder,
    colorSuccess,
    lineWidth,
    colorPrimaryBorderHover,
    colorPrimary,
    antCls,
    fontSize,
    marginSM,
    marginLG,
    controlHeight,
    controlHeightSM,
    lineHeight,
    controlOutlineWidth,
    controlOutline,
    colorErrorOutline,
    colorWarningOutline,
    colorTextSecondary,
    colorTextDescription,
    paddingXS,
    borderRadius,
    labelColonMarginInlineStart,
    labelColonMarginInlineEnd,
    labelRequiredMarkColor,
    verticalLabelPadding,
    calc,
    max,
  } = token

  const hover = (color = colorPrimaryBorderHover): CSSProperties => ({
    borderColor: color,
    borderInlineEndWidth: lineWidth,
  })

  const active = (color = colorPrimary, outlineColor = controlOutline): CSSProperties => ({
    borderColor: color,
    borderInlineEndWidth: lineWidth,
    outline: 0,
    boxShadow: `0 0 0 ${controlOutlineWidth} ${outlineColor}`,
  })

  const extraLabelHeight = calc(controlHeightSM).sub(2).equal()

  return {
    [componentCls]: {
      '&-layout-vertical': {
        display: 'block',

        [`${componentCls}-label`]: {
          minHeight: calc(lineHeight).mul(fontSize).add(paddingXS).equal(),
          lineHeight,
          padding: verticalLabelPadding,

          '&-content': {
            whiteSpace: 'initial',
            textAlign: 'start',
          },
        },

        // small 下 label 行高为 24px，把垂直间距移到 margin，
        // 避免 label 盒子被 padding 撑到 32px，与控件高度不一致
        [`&${componentCls}-size-small`]: {
          [`${componentCls}-label`]: {
            paddingBottom: 0,
            marginBottom: paddingXS,
          },
        },

        [`${antCls}-label`]: {
          minHeight: calc(controlHeight).sub(10).equal(),
          lineHeight,
        },
      },

      '&-success': {
        [`${antCls}-select-selector,
          ${antCls}-cascader-picker,
          ${antCls}-picker,
          ${antCls}-input,
          ${antCls}-input-number,
          ${antCls}-input-affix-wrapper,
          ${antCls}-input-affix-wrapper,
          ${antCls}-input`]: {
          borderColor: `${colorSuccess} !important`,
        },
        [`${antCls}-select-selector,
          ${antCls}-cascader-picker,
          ${antCls}-picker,
          ${antCls}-input,
          ${antCls}-input-number,
          ${antCls}-input-affix-wrapper,
          ${antCls}-input-affix-wrapper:hover,
          ${antCls}-input:hover`]: {
          borderColor: `${colorSuccess} !important`,
        },
        [`${antCls}-input-affix-wrapper-focused,
          ${antCls}-input-affix-wrapper:focus,
          ${antCls}-input-focused,
          ${antCls}-input:focus`]: {
          borderColor: `${colorSuccess} !important`,
          borderInlineEndWidth: '1px !important',
          outline: 0,
        },
      },

      '&-warning': {
        [`${antCls}-select-selector,
          ${antCls}-cascader-picker,
          ${antCls}-picker,
          ${antCls}-input,
          ${antCls}-input-number,
          ${antCls}-input-affix-wrapper,
          ${antCls}-input-affix-wrapper,
          ${antCls}-input`]: {
          borderColor: colorWarning,
        },

        [`${antCls}-select-selector,
          ${antCls}-cascader-picker,
          ${antCls}-picker,
          ${antCls}-input,
          ${antCls}-input-number,
          ${antCls}-input-affix-wrapper,
          ${antCls}-input-affix-wrapper:hover,
          ${antCls}-input:hover`]: {
          borderColor: colorWarning,
        },

        [`${antCls}-select:not(${antCls}-select-disabled):not(${antCls}-select-customize-input)`]: {
          [`${antCls}-select-selector`]: {
            backgroundColor: colorWarningBg,
            borderColor: colorWarning,
          },

          [`&${antCls}-select-open ${antCls}-select-selector,
              &${antCls}-select-focused ${antCls}-select-selector`]: {
            ...active(colorWarning, colorWarningOutline),
          },
        },

        [`${antCls}-input-number,
          ${antCls}-picker`]: {
          backgroundColor: colorWarningBg,
          borderColor: colorWarning,

          [`&-focused,
            &:focus`]: {
            ...active(colorWarning, colorWarningOutline),
          },

          '&:not([disabled]):hover': {
            backgroundColor: colorWarningBg,
            borderColor: colorWarning,
          },
        },

        [`${antCls}-cascader-picker:focus ${antCls}-cascader-input`]: {
          backgroundColor: colorWarningBg,
          ...active(colorWarning, colorWarningOutline),
        },

        [`${antCls}-input-affix-wrapper-focused,
          ${antCls}-input-affix-wrapper:focus,
          ${antCls}-input-focused,
          ${antCls}-input:focus`]: {
          ...active(colorWarning, colorWarningOutline),
        },
      },

      '&-error': {
        [`${antCls}-select-selector,
            ${antCls}-cascader-picker,
            ${antCls}-picker,
            ${antCls}-input,
            ${antCls}-input-number,
            ${antCls}-input-affix-wrapper,
            ${antCls}-input`]: {
          borderColor: `${colorError} !important`,
        },

        [`${antCls}-select-selector,
            ${antCls}-cascader-picker,
            ${antCls}-picker,
            ${antCls}-input,
            ${antCls}-input-number,
            ${antCls}-input-affix-wrapper,
            ${antCls}-input-affix-wrapper:hover,
            ${antCls}-input:hover`]: {
          borderColor: `${colorError}  !important`,
        },

        [`${antCls}-select:not(${antCls}-select-disabled):not(${antCls}-select-customize-input)`]: {
          [`${antCls}-select-selector`]: {
            borderColor: `${colorError}  !important`,
          },

          [`&${antCls}-select-open ${antCls}-select-selector,
                &${antCls}-select-focused ${antCls}-select-selector`]: {
            ...active(colorError, colorErrorOutline),
          },
        },

        [`${antCls}-input-number,
            ${antCls}-picker`]: {
          borderColor: colorError,

          [`&-focused,
            &:focus`]: {
            ...active(colorError, colorErrorOutline),
          },

          [`&:not([disabled]):hover`]: {
            borderColor: colorError,
          },
        },

        [`${antCls}-cascader-picker:focus ${antCls}-cascader-input`]: {
          ...active(colorError, colorErrorOutline),
        },

        [`${antCls}-input-affix-wrapper-focused,
            ${antCls}-input-affix-wrapper:focus,
            ${antCls}-input-focused,
            ${antCls}-input:focus`]: {
          ...active(colorError, colorErrorOutline),
        },
      },

      '&-feedback-layout': {
        '&-terse': {
          marginBottom: marginSM,

          [`&${componentCls}-feedback-has-text:not(${componentCls}-inset)`]: {
            marginBottom: 0,
          },
        },

        '&-loose': {
          marginBottom: marginLG,
          [`&${componentCls}-feedback-has-text:not(${componentCls}-inset)`]: {
            marginBottom: max(calc(marginLG).sub(controlHeightSM).add(2).equal(), 0),
          },
        },

        '&-none': {
          marginBottom: 0,

          [`&${componentCls}-feedback-has-text:not(${componentCls}-inset)`]: {
            marginBottom: 0,
          },
        },
      },

      '&-control-wrap': {
        [`${componentCls}-control`]: {
          whiteSpace: 'pre-line',
          wordBreak: 'break-all',
        },
      },

      '&-control-align': {
        '&-left': {
          [`${componentCls}-control-content`]: {
            justifyContent: 'flex-start',
          },
        },

        '&-right': {
          [`${componentCls}-control-content`]: {
            justifyContent: 'flex-end',
          },
        },
      },

      "input[type='radio'], input[type='checkbox']": {
        width: fontSize,
        height: fontSize,
      },

      '&-feedback-layout-popover': {
        marginBottom: 8,
      },

      '&-inset': {
        borderRadius,
        border: `1px solid ${colorBorder}`,
        paddingInlineStart: 12,
        transition: '0.3s all',

        [`${antCls}-input-number,
          ${antCls}-picker,
          ${antCls}-select,
          ${antCls}-mentions,
          ${antCls}-color-picker-trigger,
          ${antCls}-input-affix-wrapper,
          ${antCls}-input`]: {
          border: 'none !important',
          boxShadow: 'none !important',
        },

        [`${antCls}-color-picker-trigger`]: {
          background: 'transparent',
        },

        [`${antCls}-input-number-actions`]: {
          border: 'none !important',

          [`${antCls}-input-number-action`]: {
            border: 'none !important',
          },
        },

        '&:hover': {
          ...hover(),
        },
      },

      '&-active': {
        [`${componentCls}-control-content-component-has-feedback-icon`]: {
          ...active(),
        },

        [`${antCls}-input-number,
          ${antCls}-picker,
          ${antCls}-select,
          ${antCls}-input`]: {
          ...active(),
        },
      },

      '&-inset-active': {
        ...active(),
      },

      '&-bordered-none': {
        [`${antCls}-input-number,
          ${antCls}-input-affix-wrapper,
          ${antCls}-picker,
          ${antCls}-select,
          ${antCls}-mentions,
          ${antCls}-color-picker-trigger,
          ${antCls}-input`]: {
          border: 'none !important',
          boxShadow: 'none !important',
        },

        [`${antCls}-color-picker-trigger`]: {
          background: 'transparent',
        },

        [`${antCls}-input-number-actions`]: {
          border: 'none !important',

          [`${antCls}-input-number-action`]: {
            border: 'none !important',
          },
        },
      },

      '&:hover': {
        [`${componentCls}-control-content-component-has-feedback-icon`]: {
          ...hover(),
        },
      },

      [`textarea${antCls}-input`]: {
        height: 'auto',
      },

      [`${componentCls}-label-tooltip-icon`]: {
        marginInlineStart: 4,

        color: token.colorTextSecondary,
        display: 'flex',
        alignItems: 'center',
        maxHeight: controlHeight,

        span: {
          display: 'inline-block',
        },
      },

      [`${componentCls}-asterisk`]: {
        color: labelRequiredMarkColor,
        marginInlineEnd: '4px',
        display: 'inline-block',
        fontFamily: 'SimSun, sans-serif',
      },

      [`${componentCls}-optional`]: {
        display: 'inline-block',
        marginInlineStart: 4,
        color: token.colorTextDescription,
      },

      [`${componentCls}-colon`]: {
        marginInlineStart: labelColonMarginInlineStart,
        marginInlineEnd: labelColonMarginInlineEnd,
      },

      [`${componentCls}-control`]: {
        maxWidth: '100%',

        // 未声明栅格宽度时占满剩余空间；声明宽度时交给 antd Col 控制 flex
        [`&:not(${componentCls}-control-col)`]: {
          flex: 1,
        },

        [`${componentCls}-control-content`]: {
          display: 'flex',

          [`${componentCls}-control-content-component`]: {
            width: '100%',
            minHeight: controlHeight,
            // 阅读态等无自带行高的内容依赖该行高撑满控件区域
            lineHeight: controlHeight,

            // ColorPicker 触发器会继承上面的行高，需恢复 antd 自身文本行高
            [`${antCls}-color-picker-trigger`]: {
              lineHeight,
            },

            [`&-has-feedback-icon`]: {
              flex: 1,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
            },
          },

          [`${componentCls}-addon-before `]: {
            marginInlineEnd: 8,
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: controlHeight,
            flexShrink: 0,
          },

          [`${componentCls}-addon-after`]: {
            marginInlineStart: 8,
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: controlHeight,
            flexShrink: 0,
          },
        },

        [`${componentCls}-help-content`]: {
          lineHeight: extraLabelHeight,
        },

        [`${componentCls}-extra`]: {
          lineHeight: extraLabelHeight,
          color: colorTextSecondary,
        },
      },

      [`${componentCls}-help`]: {
        clear: 'both',
        color: colorTextDescription,
        paddingTop: 0,
      },

      [`${componentCls}-extra`]: {
        clear: 'both',
        minHeight: extraLabelHeight,
        color: colorTextDescription,
        transition: 'color 0.3s cubic-bezier(0.215, 0.61, 0.355, 1)',
        paddingTop: 0,
      },

      [`${componentCls}-control-content-component-has-feedback-icon`]: {
        borderRadius,
        border: `1px solid ${colorBorder}`,
        paddingInlineEnd: 8,
        transition: 'all 0.3s',
        touchAction: 'manipulation',
        outline: 'none',

        [`${antCls}-input-number,
            ${antCls}-picker,
            ${antCls}-cascader-picker:focus ${antCls}-cascader-input,
            ${antCls}-select:not(${antCls}-select-customize-input)
            ${antCls}-select-selector,
            ${antCls}-input-affix-wrapper,
            ${antCls}-input`]: {
          border: 'none !important',
          boxShadow: 'none !important',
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

      [`${antCls}-upload`]: {
        background: 'transparent',
      },

      [`${antCls}-upload${antCls}-upload-drag`]: {
        background: token.colorBgBase,
      },

      [`${antCls}-radio-inline, ${antCls}-checkbox-inline`]: {
        display: 'inline-block',
        marginInlineStart: marginSM,
        fontWeight: 'normal',
        verticalAlign: 'middle',
        cursor: 'pointer',

        '&:first-child': {
          marginInlineStart: 0,
        },
      },

      [`${antCls}-radio-vertical,
          ${antCls}-checkbox-vertical`]: {
        display: 'block',
      },

      [`${antCls}-checkbox-vertical + ${antCls}-checkbox-vertical,
          ${antCls}-radio-vertical + ${antCls}-radio-vertical`]: {
        marginInlineStart: 0,
      },

      [`${antCls}-input-number`]: {
        width: '100%',
        verticalAlign: 'top',

        [`+ ${antCls}-form-text`]: {
          marginInlineStart: marginSM,
        },

        '&-handler-wrap': {
          zIndex: 2,
        },
      },
      [`${antCls}-select,
          ${antCls}-cascader-picker,
          ${antCls}-picker`]: {
        width: '100%',
      },

      [`${antCls}-input-group ${antCls}-select,
          ${antCls}-input-group ${antCls}-cascader-picker`]: {
        width: 'auto',
      },

      '&-popover': {
        [`${componentCls}-error-help`]: {
          color: `${colorError}  !important`,
        },

        [`${componentCls}-warning-help`]: {
          color: colorWarning,
        },

        [`${componentCls}-success-help`]: {
          color: `${colorSuccess} !important`,
        },
      },
    },
  }
}
