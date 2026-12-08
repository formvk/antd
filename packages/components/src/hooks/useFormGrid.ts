import { createContextHook } from '@formvk/react'

import type { Grid } from '../components/form-grid/grid'

const [FormGridProvider, useFormGridContext] = createContextHook<Grid<HTMLElement>>('FormGrid')

export { FormGridProvider }

export const useFormGrid = () => useFormGridContext(true) ?? null
