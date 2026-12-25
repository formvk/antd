import { onFieldInputValueChange } from '@formvk/core'
import type { Operation } from '@formvk/designable-core'

let timeRequest: ReturnType<typeof setTimeout> | undefined

export const useSnapshot = (operation?: Operation) => {
  if (!operation) return
  onFieldInputValueChange('*', () => {
    if (timeRequest) clearTimeout(timeRequest)
    timeRequest = setTimeout(() => {
      operation.snapshot('update:node:props')
    }, 1000)
  })
}
