import { createSchemaOptions, SchemaField as BaseSchemaField } from '@formvk/react'
import type { ComponentProps } from 'react'

import {
  ArrayCards,
  ArrayCollapse,
  ArrayItems,
  ArrayTabs,
  CollapsePanel,
  Column,
  FormCollapse,
  FormGrid,
  FormItem,
  FormTab,
  Input,
  Select,
  SelectTable,
  TabPane,
} from '../index'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { Input, Select },
  voidComponents: {
    FormItem,
    FormGrid,
    FormTab,
    TabPane,
    FormCollapse,
    CollapsePanel,
    Column,
  },
  arrayComponents: { ArrayCards, ArrayCollapse, ArrayItems, ArrayTabs, SelectTable },
  defaultDecorator: 'FormItem',
})

const SchemaField = (props: ComponentProps<typeof BaseSchemaField>) => (
  <OptionsProvider>
    <BaseSchemaField {...props} />
  </OptionsProvider>
)

export { f, SchemaField }
