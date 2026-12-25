import { createStyles } from '../../styling/createStyles'

export const useFoldItemStyles = createStyles(() => ({
  root: {
    '.ant-formvk-item-label-content': {
      overflow: 'visible',
    },
  },
  base: {
    cursor: 'pointer',
  },
  title: {
    display: 'flex',
    alignItems: 'center',
    marginLeft: -10,
    cursor: 'pointer',
    '.dr-icon': {
      transform: 'translateX(-3px)',
      svg: {
        transition: 'all 0.15s ease-in-out',
        transform: 'rotate(-90deg)',
      },
    },
    '&.expand': {
      '.dr-icon svg': {
        transform: 'rotate(0deg)',
      },
    },
  },
  extra: {
    marginTop: -10,
    marginLeft: -10,
    marginRight: -10,
    marginBottom: 10,
    padding: '10px 10px 0 10px',
    backgroundColor: 'var(--dr-bg-surface-2, #f7f8fb)',
  },
}))
