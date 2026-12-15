import { createSchemaOptions, SchemaField as BaseSchemaField } from '@formvk/react'
import type { ComponentProps } from 'react'

import { arrayComponents, fieldComponents, voidComponents } from '../index'

// 直接复用包内的分类注册表，避免手写清单与实现漂移
const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const SchemaField = (props: ComponentProps<typeof BaseSchemaField>) => (
  <OptionsProvider>
    <BaseSchemaField {...props} />
  </OptionsProvider>
)

export { f, SchemaField }
