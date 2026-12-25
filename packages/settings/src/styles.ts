import { genStyleHook } from './styling/genStyleHook'

/**
 * SettingsForm 样式：沿用 components 包的 genStyleHook + Design Token 方案。
 * 保留 dr-settings-form* 语义类（DrawerSetter 依赖 .dr-settings-form-wrapper）。
 */
export const useSettingsFormStyle = genStyleHook('SettingsForm', token => {
  const { componentCls, antCls, colorBorderSecondary, colorTextTertiary } = token
  return {
    [`${componentCls}-wrapper`]: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
      [`${componentCls}`]: {
        padding: '0 20px',
      },
      [`${componentCls}-content`]: {
        flexGrow: 1,
        overflow: 'overlay',
      },
      [`${componentCls}-empty`]: {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'center',
        height: '100%',
        color: colorTextTertiary,
      },
      [`${antCls}-formvk-item`]: {
        borderBottom: `1px solid ${colorBorderSecondary}`,
        paddingBottom: 8,
        marginBottom: 8,
        marginTop: 8,
        '*': {
          fontSize: 13,
        },
        [`${antCls}-formvk-item-control-content-component`]: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          [`& > ${antCls}-radio-group`]: {
            display: 'flex !important',
            width: '100%',
            [`${antCls}-radio-button-wrapper`]: {
              display: 'flex',
              justifyContent: 'center',
              padding: '0 6px !important',
              alignItems: 'center',
              flexGrow: 2,
            },
          },
          [`& > ${antCls}-slider`]: {
            flexShrink: 0,
            minWidth: 0,
            width: '100%',
          },
          [`& > ${antCls}-select`]: {
            maxWidth: 140,
          },
        },
      },
    },
  }
})
