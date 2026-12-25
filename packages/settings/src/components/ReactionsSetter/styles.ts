import { genStyleHook } from '../../styling/genStyleHook'

/**
 * ReactionsSetter 样式：沿用 components 包的 genStyleHook + Design Token 方案。
 * 保留 dr-reactions-setter、reaction-runner、reaction-state 等语义类。
 */
export const useReactionsSetterStyle = genStyleHook('ReactionsSetter', token => {
  const { componentCls, antCls, colorBgContainer, colorBorderSecondary } = token
  const collapseCls = `${antCls}-collapse`
  return {
    [componentCls]: {
      width: '100%',
      minHeight: 623,
      overflow: 'hidden',
      '& ::-webkit-scrollbar': {
        width: 5,
        height: 5,
      },
      '& ::-webkit-scrollbar-thumb': {
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        borderRadius: 0,
        transition: 'all 0.25s ease-in-out',
      },
      '& ::-webkit-scrollbar-thumb:hover': {
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
      },
      [collapseCls]: {
        border: `1px solid ${colorBorderSecondary}`,
        [`${collapseCls}-header`]: {
          padding: '8px 10px !important',
          backgroundColor: `${colorBgContainer} !important`,
          borderBottom: `1px solid ${colorBorderSecondary} !important`,
          fontWeight: '500 !important',
          [`${collapseCls}-arrow`]: {
            marginRight: '4px !important',
          },
        },
        [`${collapseCls}-item`]: {
          border: 'none !important',
        },
        [`${collapseCls}-content`]: {
          border: 'none !important',
          transition: 'none !important',
        },
        [`${collapseCls}-content-box`]: {
          padding: '12px !important',
        },
      },
      '.reaction-runner': {
        [`${collapseCls}-content-box`]: {
          padding: '12px 0 !important',
        },
      },
      '.reaction-state': {
        [`${collapseCls}-content-box`]: {
          padding: '12px 0 !important',
        },
      },
    },
  }
})

/**
 * FieldPropertySetter 样式：沿用 components 包的 genStyleHook + Design Token 方案。
 * 保留 dr-field-property-setter* 语义类。
 */
export const useFieldPropertySetterStyle = genStyleHook('FieldPropertySetter', token => {
  const { componentCls, colorText } = token
  return {
    [componentCls]: {
      display: 'flex',
      height: 300,
      [`${componentCls}-coder-wrapper`]: {
        display: 'flex',
        flexGrow: 2,
        height: '100%',
        paddingLeft: 10,
        position: 'relative',
        flexDirection: 'column',
      },
      [`${componentCls}-coder-start`]: {
        fontSize: 18,
        lineHeight: '30px',
        marginBottom: 4,
        color: colorText,
        fontWeight: 300,
        flexGrow: 0,
        opacity: 0.96,
        height: 31,
      },
      [`${componentCls}-coder-end`]: {
        fontSize: 18,
        height: 31,
        color: colorText,
        marginTop: 4,
        marginBottom: 4,
        lineHeight: '30px',
        fontWeight: 300,
        flexGrow: 0,
        opacity: 0.96,
      },
      [`${componentCls}-coder`]: {
        minWidth: 0,
        flexGrow: 2,
        paddingLeft: 10,
      },
    },
  }
})
