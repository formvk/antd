import { createStyles } from '../../styling/createStyles'

export const useInputItemsStyles = createStyles(() => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    marginLeft: -8,
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 10,
    color: '#333',
    '&.vertical': {
      flexDirection: 'column',
      alignItems: 'flex-start',
      '.dr-input-items-item-controller': {
        width: '100%',
      },
    },
  },
  icon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 8px',
    flexShrink: 0,
    flexGrow: 0,
    color: '#333',
  },
  controller: {
    minWidth: 0,
    flexShrink: 1,
    flexGrow: 1,
    '.ant-radio-group': {
      display: 'flex',
      '.ant-radio-button-wrapper': {
        flexGrow: 1,
        display: 'flex',
        justifyContent: 'center',
      },
    },
  },
}))
