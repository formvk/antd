import { createContextHook } from '@formvk/react'

import type { IFormLayoutContext } from '../components/form-layout'

const [FormLayoutDeepProvider, useFormDeepLayoutContext] = createContextHook<IFormLayoutContext>('FormLayoutDeep')

const [FormLayoutShallowProvider, useFormShallowLayoutContext] =
  createContextHook<IFormLayoutContext>('FormLayoutShallow')

// 空布局对象保持模块级引用稳定，未包裹 FormLayout 时复用同一份空值
const EMPTY_LAYOUT: IFormLayoutContext = {}

export { FormLayoutDeepProvider, FormLayoutShallowProvider }

export const useFormDeepLayout = () => useFormDeepLayoutContext(true) ?? EMPTY_LAYOUT

export const useFormShallowLayout = () => useFormShallowLayoutContext(true) ?? EMPTY_LAYOUT

export const useFormLayout = () => ({
  ...useFormDeepLayout(),
  ...useFormShallowLayout(),
})
