import { createStyles } from '../../styling/createStyles'

export const useCornerInputStyles = createStyles(() => ({
  root: {
    display: 'flex',
  },
  column: {
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
  },
  cell: {
    width: 26,
    height: 26,
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    borderRadius: 3,
    color: 'rgba(0, 0, 0, 0.6)',
    margin: 5,
    '&.active': {
      background: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2))',
    },
  },
}))
