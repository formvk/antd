import { SchemaField as FormSchemaField } from '@formvk/react'
import React from 'react'
// eslint-disable-next-line import/no-unassigned-import
import 'dayjs'

import { schemaComponents } from './schemaComponents'

export interface SettingsSchemaFieldProps {
  schema?: any
  components?: Record<string, React.ComponentType<any>>
  scope?: Record<string, any>
  name?: string | number
  basePath?: any
  [key: string]: any
}

export const SchemaField: React.FC<SettingsSchemaFieldProps> = ({ components, ...props }) => {
  const mergedComponents = React.useMemo(() => ({ ...schemaComponents, ...(components ?? {}) }), [components])
  return <FormSchemaField {...(props as any)} components={mergedComponents} />
}
