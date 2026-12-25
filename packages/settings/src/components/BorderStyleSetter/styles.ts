import { createStyles } from '../../styling/createStyles'

export const useBorderStyleSetterStyles = createStyles(() => ({
  root: {
    display: 'flex',
  },
  position: {
    marginLeft: -10,
  },
  input: {
    height: 110,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  solidLine: {
    position: 'relative',
    width: '100%',
    height: '100%',
    display: 'block',
    '&::after': {
      position: 'absolute',
      top: '50%',
      left: 0,
      display: 'block',
      content: '""',
      height: 0,
      width: '100%',
      borderTop: '2px solid currentColor',
      transform: 'translateY(-50%)',
    },
  },
  dashedLine: {
    position: 'relative',
    width: '100%',
    height: '100%',
    display: 'block',
    '&::after': {
      position: 'absolute',
      top: '50%',
      left: 0,
      display: 'block',
      content: '""',
      height: 0,
      width: '100%',
      borderTop: '2px dashed currentColor',
      transform: 'translateY(-50%)',
    },
  },
  dottedLine: {
    position: 'relative',
    width: '100%',
    height: '100%',
    display: 'block',
    '&::after': {
      position: 'absolute',
      top: '50%',
      left: 0,
      display: 'block',
      content: '""',
      height: 0,
      width: '100%',
      borderTop: '2px dotted currentColor',
      transform: 'translateY(-50%)',
    },
  },
}))
