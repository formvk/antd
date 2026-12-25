import { createStyles } from '../../styling/createStyles'

export const useDisplayStyleSetterStyles = createStyles(() => ({
  radio: {
    display: 'flex !important',
    width: '100%',
    '.ant-radio-button-wrapper': {
      flexGrow: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 0,
    },
  },
}))
