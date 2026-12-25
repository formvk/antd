import { genStyleHook } from '../../styling/genStyleHook'

export const useImageInputStyle = genStyleHook('ImageInput', token => {
  const { componentCls } = token
  return {
    [componentCls]: {
      width: '100%',
    },
  }
})
