import { createStyles } from '../../styling/createStyles'

export const usePositionInputStyles = createStyles(() => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
  },
  row: {
    display: 'flex',
    justifyContent: 'center',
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
    color: '#333',
    margin: 5,
    '&.active': {
      background: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2))',
    },
  },
}))
