import { createContextHook } from '@formvk/react'
import { isValid } from '@formvk/shared'
import type { ReactNode } from 'react'

const [PlaceholderProvider, usePlaceholderContext] = createContextHook<ReactNode>('Placeholder')

export const Placeholder = PlaceholderProvider

export const usePlaceholder = (value?: any) => {
  const placeholder = usePlaceholderContext(true) || 'N/A'
  return isValid(value) && value !== '' ? value : placeholder
}
