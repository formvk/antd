import { createStyles } from './styling/createStyles'

/**
 * SettingsForm 样式：从 src/styles.less 迁移到 cssinjs。
 * 保留 dr-settings-form* 语义类（DrawerSetter 依赖 .dr-settings-form-wrapper）。
 */
export const useSettingsFormStyles = createStyles(() => ({
  wrapper: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
    '.ant-formvk-item': {
      borderBottom: '1px solid #f5f5f5',
      paddingBottom: 8,
      marginBottom: 8,
      marginTop: 8,
      '*': {
        fontSize: 13,
      },
      '.ant-formvk-item-control-content-component': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        '& > .ant-radio-group': {
          display: 'flex !important',
          width: '100%',
          '.ant-radio-button-wrapper': {
            display: 'flex',
            justifyContent: 'center',
            padding: '0 6px !important',
            alignItems: 'center',
            flexGrow: 2,
          },
        },
        '& > .ant-slider': {
          flexShrink: 0,
          minWidth: 0,
          width: '100%',
        },
        '& > .ant-select': {
          maxWidth: 140,
        },
      },
    },
  },
  content: {
    flexGrow: 1,
    overflow: 'overlay',
  },
  form: {
    padding: '0 20px',
  },
  empty: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    height: '100%',
    color: '#888',
  },
}))
