import { genStyleHook } from '../../../shared'
import type { GenerateStyle } from '../../../shared'
import { getAnimationStyle } from './animation'
import { getGridStyle } from './grid'
import { genOtherStyle } from './other'

const genSmallStyle: GenerateStyle = token => {
  const { componentCls, antCls, controlHeightSM, marginLG, fontSizeSM, lineHeightSM, calc } = token
  return {
    fontSize: fontSizeSM,
    lineHeight: controlHeightSM,
    [`${componentCls}-label`]: {
      lineHeight: controlHeightSM,
      minHeight: calc(controlHeightSM).sub(4).equal(),

      '> label': {
        height: calc(controlHeightSM).sub(2).equal(),
      },
    },

    [`${componentCls}-control`]: {
      [`${componentCls}-control-content`]: {
        minHeight: calc(controlHeightSM).sub(4).equal(),

        [`${componentCls}-control-content-component`]: {
          minHeight: calc(controlHeightSM).sub(4).equal(),
          lineHeight: lineHeightSM,
        },
      },
    },

    [`${componentCls}-help-content`]: {
      lineHeight: calc(controlHeightSM).sub(4).equal(),
    },

    [`${componentCls}-extra`]: {
      minHeight: calc(controlHeightSM).sub(4).equal(),
      lineHeight: calc(controlHeightSM).sub(4).equal(),
    },

    [`${antCls}-input-affix-wrapper,
      ${antCls}-input-number,
      ${antCls}-picker`]: {
      padding: `0px 11px`,

      input: {
        height: calc(controlHeightSM).sub(4).equal(),
        fontSize: fontSizeSM,
      },
    },

    [`${antCls}-cascader-picker`]: {
      height: calc(controlHeightSM).sub(4).equal(),

      input: {
        padding: '0 7px',
        height: calc(controlHeightSM).sub(4).equal(),
        fontSize: fontSizeSM,
      },
    },

    [`${antCls}-select-single:not(${antCls}-select-customize-input) ${antCls}-select-selector`]: {
      padding: `0px 11px`,
      height: calc(controlHeightSM).sub(4).equal(),
      fontSize: fontSizeSM,
      lineHeight: controlHeightSM,

      [`${antCls}-select-selection-search`]: {
        height: controlHeightSM,
        lineHeight: calc(controlHeightSM).sub(4).equal(),

        '&-input': {
          height: calc(controlHeightSM).sub(4).equal(),
          lineHeight: calc(controlHeightSM).sub(4).equal(),
        },
      },

      [`${antCls}-select-selection-placeholder`]: {
        height: controlHeightSM,
        lineHeight: calc(controlHeightSM).sub(4).equal(),
      },

      [`${antCls}-select-selection-item`]: {
        height: controlHeightSM,
        lineHeight: calc(controlHeightSM).sub(4).equal(),
      },
      [`${antCls}-select-multiple:not(${antCls}-select-customize-input)
          ${antCls}-select-selector`]: {
        padding: '0px 2px',
        height: calc(controlHeightSM).sub(4).equal(),
        fontSize: fontSizeSM,
        lineHeight: controlHeightSM,

        '&::after': {
          height: calc(controlHeightSM).sub(8).equal(),
          lineHeight: calc(controlHeightSM).sub(8).equal(),
        },

        [`${antCls}-select-selection-search`]: {
          height: calc(controlHeightSM).sub(8).equal(),
          lineHeight: calc(controlHeightSM).sub(8).equal(),
          marginInlineStart: 0,

          '&-input': {
            height: controlHeightSM,
            lineHeight: calc(controlHeightSM).sub(4).equal(),
          },
        },

        [`${antCls}-select-selection-placeholder`]: {
          height: calc(controlHeightSM).sub(4).equal(),
          lineHeight: controlHeightSM,
          marginInlineStart: 4,
        },

        [`${antCls}-select-selection-overflow-item`]: {
          alignSelf: 'flex-start',

          [`${antCls}-select-selection-item`]: {
            lineHeight: calc(controlHeightSM).sub(10).equal(),
            height: calc(controlHeightSM).sub(8).equal(),
          },
        },
      },

      [`&${componentCls}-feedback-layout-terse`]: {
        marginBottom: 8,

        [`&${componentCls}-feedback-has-text:not(${componentCls}-inset)`]: {
          marginBottom: 0,
        },
      },

      [`&${componentCls}-feedback-layout-loose`]: {
        marginBottom: marginLG,

        [`&${componentCls}-feedback-has-text:not(${componentCls}-inset)`]: {
          marginBottom: 0,
        },
      },
    },
  }
}

const genLargeStyle: GenerateStyle = token => {
  const { componentCls, antCls, fontSizeLG, controlHeightLG, controlHeightSM, marginLG, lineHeightLG, calc } = token
  return {
    fontSize: fontSizeLG,
    lineHeight: controlHeightLG,
    [`${componentCls}-label`]: {
      lineHeight: controlHeightLG,
      minHeight: calc(controlHeightLG).sub(2).equal(),

      '> label': {
        height: controlHeightLG,
      },
    },

    [`${componentCls}-control`]: {
      [`${componentCls}-control-content`]: {
        minHeight: calc(controlHeightLG).sub(2).equal(),

        [`${componentCls}-control-content-component`]: {
          minHeight: calc(controlHeightLG).sub(2).equal(),
          lineHeight: lineHeightLG,
        },
      },
    },

    [`${componentCls}-help-content`]: {
      lineHeight: controlHeightSM,
    },

    [`${componentCls}-extra`]: {
      minHeight: controlHeightSM,
      lineHeight: controlHeightSM,
    },

    [`${antCls}-input`]: {
      fontSize: fontSizeLG,
    },

    [`${antCls}-input-number`]: {
      fontSize: fontSizeLG,

      input: {
        height: calc(controlHeightLG).sub(2).equal(),
      },
    },

    [`${antCls}-input-affix-wrapper,
      ${antCls}-picker`]: {
      padding: `0px 11px`,
      lineHeight: calc(controlHeightLG).sub(2).equal(),
      input: {
        height: calc(controlHeightLG).sub(2).equal(),
        fontSize: fontSizeLG,
      },
    },

    [`${antCls}-btn`]: {
      height: controlHeightLG,
      padding: '0 8px',
    },

    [`${antCls}-radio-button-wrapper`]: {
      height: controlHeightLG,
      lineHeight: controlHeightLG,
    },

    [`${antCls}-cascader-picker`]: {
      height: calc(controlHeightLG).sub(2).equal(),

      input: {
        padding: '0 11px',
        height: calc(controlHeightLG).sub(2).equal(),
        fontSize: fontSizeLG,
      },
    },

    [`${antCls}-select-single:not(${antCls}-select-customize-input) ${antCls}-select-selector`]: {
      padding: `0px 11px`,
      height: controlHeightLG,
      fontSize: fontSizeLG,
      lineHeight: controlHeightLG,

      [`${antCls}-select-selection-search`]: {
        height: controlHeightLG,
        lineHeight: calc(controlHeightLG).sub(2).equal(),

        '&-input': {
          height: controlHeightLG,
          lineHeight: calc(controlHeightLG).sub(2).equal(),
        },
      },

      [`${antCls}-select-selection-placeholder`]: {
        height: controlHeightLG,
        lineHeight: controlHeightLG,
      },

      [`${antCls}-select-selection-item`]: {
        height: controlHeightLG,
        lineHeight: controlHeightLG,
      },
      [`${antCls}-select-multiple:not(${antCls}-select-customize-input)
          ${antCls}-select-selector`]: {
        padding: '0px 2px',
        height: calc(controlHeightLG).sub(2).equal(),
        fontSize: fontSizeLG,
        lineHeight: controlHeightLG,

        '&::after': {
          height: calc(controlHeightLG).sub(8).equal(),
          lineHeight: calc(controlHeightLG).sub(8).equal(),
        },

        [`${antCls}-select-selection-search`]: {
          height: calc(controlHeightLG).sub(8).equal(),
          lineHeight: calc(controlHeightLG).sub(8).equal(),

          '&-input': {
            height: controlHeightLG,
            lineHeight: calc(controlHeightLG).sub(12).equal(),
          },
        },

        [`${antCls}-select-selection-placeholder`]: {
          height: calc(controlHeightLG).sub(8).equal(),
          lineHeight: calc(controlHeightLG).sub(8).equal(),
        },

        [`${antCls}-select-selection-overflow-item`]: {
          alignSelf: 'flex-start',

          [`${antCls}-select-selection-item`]: {
            lineHeight: calc(controlHeightLG).sub(10).equal(),
            height: calc(controlHeightLG).sub(8).equal(),
          },
        },
      },

      [`&${componentCls}-feedback-layout-terse`]: {
        marginBottom: 8,

        [`&${componentCls}-feedback-has-text:not(${componentCls}-inset)`]: {
          marginBottom: 0,
        },
      },

      [`&${componentCls}-feedback-layout-loose`]: {
        marginBottom: marginLG,

        [`&${componentCls}-feedback-has-text:not(${componentCls}-inset)`]: {
          marginBottom: 0,
        },
      },
    },
  }
}

const genLabelStyle: GenerateStyle = token => {
  const {
    componentCls,
    controlHeight,
    controlHeightSM,
    labelColor,
    labelFontSize,
    labelHeight,
    marginLG,
    marginSM,
    lineHeight,
    calc,
  } = token
  return {
    lineHeight: labelHeight,
    minHeight: calc(labelHeight).sub(2).equal(),
    position: 'relative',
    display: 'flex',
    color: labelColor,
    fontSize: labelFontSize,

    label: {
      cursor: 'text',
    },

    '&-content': {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      label: {
        whiteSpace: 'nowrap',
      },
    },

    '&-tooltip': {
      cursor: 'help',
      '*': {
        cursor: 'help',
      },
      label: {
        borderBottom: '1px dashed currentColor',
      },
    },

    '&-feedback-layout': {
      '&-terse': {
        marginBottom: marginSM,
      },

      '&-loose': {
        marginBottom: marginLG,
      },

      '&-none': {
        marginBottom: 0,
      },

      '&-terse, &-loosee, &-none': {
        [`&.${componentCls}-feedback-has-text:not(${componentCls}-inset)`]: {
          marginBottom: 0,
        },
      },
    },

    '&-control': {
      flex: 1,
      maxWidth: '100%',

      [`&.${componentCls}-control-content`]: {
        display: 'flex',

        '&-component': {
          width: '100%',
          minHeight: calc(controlHeight).sub(2).equal(),
          lineHeight: lineHeight,

          '&-has-feedback-icon': {
            flex: 1,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
          },
        },

        [`${componentCls}-addon`]: {
          '&-before': {
            marginInlineEnd: marginSM,
          },

          '&-after': {
            marginInlineEnd: marginSM,
          },

          '&-before, &-after': {
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: controlHeight,
            flexShrink: 0,
          },
        },
      },

      [`${componentCls}-help-content`]: {
        lineHeight: controlHeightSM,
      },

      [`${componentCls}-extra`]: {
        lineHeight: controlHeightSM,
        color: token.colorTextSecondary,
      },
    },
  }
}

const genFormItemStyle: GenerateStyle = token => {
  const { componentCls, fontSize, margin, itemMarginBottom } = token
  return {
    [componentCls]: {
      display: 'flex',
      position: 'relative',
      marginBottom: itemMarginBottom,
      fontSize: fontSize,

      [`&${componentCls}-layout-inline`]: {
        display: 'inline-flex',
        flex: 'none',
        verticalAlign: 'top',
        marginInlineEnd: margin,
      },

      [`${componentCls}-label`]: genLabelStyle(token),

      [`&${componentCls}-size-small`]: genSmallStyle(token),

      [`&${componentCls}-size-large`]: genLargeStyle(token),

      '&-label': {
        '&-align': {
          [`&-left, &-start`]: {
            [`> ${componentCls}-label`]: {
              justifyContent: 'flex-start',
            },
          },

          [`&-right, &-end`]: {
            [`> ${componentCls}-label`]: {
              justifyContent: 'flex-end',
            },
          },
        },
        ['&-wrap']: {
          [`${componentCls}-label`]: {
            label: {
              whiteSpace: 'pre-line',
              wordBreak: 'break-all',
            },
          },
        },
      },
    },
  }
}

export const useStyle = genStyleHook(
  'FormItem',
  token => {
    return [genFormItemStyle(token), getAnimationStyle(token), genOtherStyle(token), getGridStyle(token)]
  },
  token => ({
    labelRequiredMarkColor: token.colorError,
    labelColor: token.colorTextHeading,
    labelFontSize: token.fontSize,
    labelHeight: token.controlHeight,
    labelColonMarginInlineStart: token.marginXXS / 2,
    labelColonMarginInlineEnd: token.marginXS,
    itemMarginBottom: token.marginLG,
    verticalLabelPadding: `0 0 ${token.paddingXS}px`,
  })
)
