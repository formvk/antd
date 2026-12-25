import { createStyles } from '../../styling/createStyles'

export const useCollapseItemStyles = createStyles(() => ({
  root: {
    flexWrap: 'wrap',
    '&.expand': {
      '.dr-collapse-item-content': {
        display: 'block',
      },
      '.dr-collapse-item-header-expand': {
        transform: 'rotate(0)',
      },
    },
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    padding: '5px 20px',
    margin: '-1px -20px 0 -20px',
    color: 'var(--dr-text-3, #8e8e93)',
    borderTop: '1px solid var(--dr-border, rgba(60,60,67,0.12))',
    borderBottom: '1px solid var(--dr-border, rgba(60,60,67,0.12))',
    backgroundColor: 'var(--dr-bg-surface-2, #f7f8fb)',
    cursor: 'pointer',
    transition: 'all 0.25s ease-in-out',
    fontSize: 13,
  },
  headerExpand: {
    marginLeft: -13,
    transform: 'rotate(-90deg)',
    fontSize: 12,
    transition: 'all 0.15s ease-in-out',
    marginRight: 3,
  },
  content: {
    display: 'none',
    width: '100%',
    paddingTop: 4,
    '& > div:last-child': {
      borderBottom: 'none !important',
    },
  },
}))
