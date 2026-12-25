import { genStyleHook } from '../../styling/genStyleHook'

export const useMonacoInputStyle = genStyleHook('MonacoInput', token => {
  const { componentCls } = token
  return {
    [componentCls]: {
      position: 'relative',
      transition: 'all 0.15s ease-in-out',
      width: '100%',
      height: '100%',
      opacity: 0,
      display: 'flex',
      '&.loaded': {
        opacity: 1,
      },
      '.monaco-error-highline': {
        left: '0px !important',
        width: '5px !important',
        height: '5px !important',
        background: 'red !important',
        borderRadius: '100% !important',
        transform: 'translate(35px, 5px) !important',
      },
      [`${componentCls}-view`]: {
        flexGrow: 2,
        height: '100%',
      },
      [`${componentCls}-helper`]: {
        position: 'absolute',
        bottom: 10,
        right: '5%',
        zIndex: 2,
      },
    },
  }
})
