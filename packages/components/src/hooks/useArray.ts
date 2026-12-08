import type { ArrayField } from '@formvk/core'
import { createContextHook } from '@formvk/react'
import type { Schema } from '@formvk/react'

import type { IArrayBaseItemProps, IArrayBaseProps } from '../components/array-base'

export interface IArrayBaseContext {
  props: IArrayBaseProps
  field: ArrayField
  schema: Schema
}

const [ArrayBaseProvider, useArrayBaseContext] = createContextHook<IArrayBaseContext>('ArrayBase')

const [ItemProvider, useItemContext] = createContextHook<IArrayBaseItemProps>('ArrayItem')

export { ArrayBaseProvider, ItemProvider }

const takeRecord = (val: any, index?: number) => (typeof val === 'function' ? val(index) : val)

export const useArray = () => useArrayBaseContext(true) ?? null

export const useIndex = (index?: number) => {
  const ctx = useItemContext(true)
  return (ctx ? ctx.index : index) || 0
}

export const useRecord = (record?: number) => {
  const ctx = useItemContext(true)
  return takeRecord(ctx ? ctx.record : record, ctx?.index)
}
