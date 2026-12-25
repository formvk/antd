import { createStyles } from '../../styling/createStyles'

export const useFlexStyleSetterStyles = createStyles(() => ({
  root: {
    '.dr-input-items': {
      marginTop: -10,
      marginLeft: -10,
      marginRight: -10,
      marginBottom: 10,
      padding: '10px 10px 0 10px',
      backgroundColor: '#f5f5f5',
      '.ant-radio-group': {
        display: 'flex',
        width: '100%',
        '.ant-radio-button-wrapper': {
          flexGrow: 1,
          display: 'flex',
          justifyContent: 'center',
          padding: 0,
        },
      },
    },
  },
}))
