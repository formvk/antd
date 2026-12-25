import { createStyles } from '../../styling/createStyles'

export const usePolyInputStyles = createStyles(() => ({
  root: {
    display: 'flex',
    width: '100%',
    alignItems: 'center',
  },
  content: {
    flexGrow: 2,
    marginRight: 2,
    display: 'flex',
    '.ant-select': {
      width: '100%',
    },
    '.ant-input-number': {
      width: '100%',
    },
  },
  controller: {
    border: '1px solid #f5f5f5',
    borderRadius: 2,
    cursor: 'pointer',
    padding: '0 8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 0,
  },
}))
