import { createStyles } from '../../styling/createStyles'

/**
 * DataSourceSetter 样式：从 styles.less 迁移到 cssinjs。
 * 保留 dr-data-source-setter* 语义类作为外部覆盖钩子。
 */
export const useDataSourceSetterStyles = createStyles(() => ({
  root: {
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
  },
  nodeTitle: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nodeTitleIcon: {
    transition: 'all 0.15s ease-in-out',
    opacity: 0,
    '&:hover': {
      color: '#1677ff',
    },
  },
  layout: {
    display: 'flex',
    justifyContent: 'space-around',
    border: '1px solid #f5f5f5',
    borderRadius: 3,
    '.ant-tree-treenode': {
      paddingRight: 10,
      whiteSpace: 'nowrap',
      '&:hover': {
        '.dr-data-source-setter-node-title-icon': {
          opacity: 1,
        },
      },
    },
  },
  layoutItem: {
    position: 'relative',
    '&.left': {
      width: '40%',
      borderRight: '1px solid #f5f5f5',
    },
    '&.right': {
      width: '60%',
    },
  },
  layoutItemHeader: {
    display: 'flex',
    flex: 'none',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 40,
    padding: '8px 12px 9px',
    borderBottom: '1px solid #f5f5f5',
    borderRadius: '2px 2px 0 0',
  },
  layoutItemContent: {
    padding: '2%',
    height: 300,
    maxHeight: 300,
    overflow: 'scroll',
  },
}))
