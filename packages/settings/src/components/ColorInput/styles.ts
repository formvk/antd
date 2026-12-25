import { createStyles } from '../../styling/createStyles'

export const useColorInputStyles = createStyles(() => ({
  root: {
    width: '100%',
    '.ant-popover-inner-content': {
      padding: '0 !important',
      userSelect: 'none',
    },
  },
  colorTips: {
    width: 20,
    height: 20,
    borderRadius: 2,
    border: '1px solid #f5f5f5',
    cursor: 'pointer',
  },
}))
