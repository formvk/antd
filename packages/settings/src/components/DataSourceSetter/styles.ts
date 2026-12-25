import { genStyleHook } from '../../styling/genStyleHook'

/**
 * DataSourceSetter 样式：沿用 components 包的 genStyleHook + Design Token 方案。
 * 保留 dr-data-source-setter* 语义类作为外部覆盖钩子。
 */
export const useDataSourceSetterStyle = genStyleHook('DataSourceSetter', token => {
  const { componentCls, antCls, colorBorderSecondary, colorPrimary } = token
  return {
    [componentCls]: {
      display: 'flex',
      justifyContent: 'space-around',
      border: `1px solid ${colorBorderSecondary}`,
      borderRadius: 3,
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
      [`${componentCls}-node-title`]: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      },
      [`${componentCls}-node-title-icon`]: {
        transition: 'all 0.15s ease-in-out',
        opacity: 0,
        '&:hover': {
          color: colorPrimary,
        },
      },
      [`${antCls}-tree-treenode`]: {
        paddingRight: 10,
        whiteSpace: 'nowrap',
        '&:hover': {
          [`${componentCls}-node-title-icon`]: {
            opacity: 1,
          },
        },
      },
      [`${componentCls}-layout-item`]: {
        position: 'relative',
        '&.left': {
          width: '40%',
          borderRight: `1px solid ${colorBorderSecondary}`,
        },
        '&.right': {
          width: '60%',
        },
      },
      [`${componentCls}-layout-item-header`]: {
        display: 'flex',
        flex: 'none',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 40,
        padding: '8px 12px 9px',
        borderBottom: `1px solid ${colorBorderSecondary}`,
        borderRadius: '2px 2px 0 0',
      },
      [`${componentCls}-layout-item-content`]: {
        padding: '2%',
        height: 300,
        maxHeight: 300,
        overflow: 'scroll',
      },
    },
  }
})
