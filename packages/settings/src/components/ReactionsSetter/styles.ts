import { createStyles } from '../../styling/createStyles'

/**
 * ReactionsSetter / FieldPropertySetter 共享样式：从 styles.less 迁移到 cssinjs。
 * 保留 dr-reactions-setter、reaction-runner、reaction-state、dr-field-property-setter 等语义类。
 */
export const useReactionsSetterStyles = createStyles(() => ({
  root: {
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
    '.ant-collapse': {
      border: '1px solid #f5f5f5',
      '&-header': {
        padding: '8px 10px !important',
        backgroundColor: '#fff !important',
        borderBottom: '1px solid #f5f5f5 !important',
        fontWeight: '500 !important',
        '.ant-collapse-arrow': {
          marginRight: '4px !important',
        },
      },
      '&-item': {
        border: 'none !important',
      },
      '&-content': {
        border: 'none !important',
        transition: 'none !important',
      },
      '&-content-box': {
        padding: '12px !important',
      },
    },
    '.reaction-runner': {
      '.ant-collapse-content-box': {
        padding: '12px 0 !important',
      },
    },
    '.reaction-state': {
      '.ant-collapse-content-box': {
        padding: '12px 0 !important',
      },
    },
  },
  fieldPropertySetter: {
    display: 'flex',
    height: 300,
  },
  coderWrapper: {
    display: 'flex',
    flexGrow: 2,
    height: '100%',
    paddingLeft: 10,
    position: 'relative',
    flexDirection: 'column',
  },
  coderStart: {
    fontSize: 18,
    lineHeight: '30px',
    marginBottom: 4,
    color: '#333',
    fontWeight: 300,
    flexGrow: 0,
    opacity: 0.96,
    height: 31,
  },
  coderEnd: {
    fontSize: 18,
    height: 31,
    color: '#333',
    marginTop: 4,
    marginBottom: 4,
    lineHeight: '30px',
    fontWeight: 300,
    flexGrow: 0,
    opacity: 0.96,
  },
  coder: {
    minWidth: 0,
    flexGrow: 2,
    paddingLeft: 10,
  },
}))
