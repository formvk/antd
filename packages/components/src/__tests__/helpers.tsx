import { createSchemaOptions, SchemaField as BaseSchemaField } from '@formvk/react'
import type { ComponentProps } from 'react'

import {
  ArrayCards,
  ArrayCollapse,
  ArrayItems,
  ArrayTabs,
  Cascader,
  CollapsePanel,
  Column,
  FormCollapse,
  FormGrid,
  FormItem,
  FormStep,
  FormTab,
  Input,
  Select,
  SelectTable,
  StepPane,
  TabPane,
  TreeSelect,
} from '../index'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { Cascader, Input, Select, TreeSelect },
  voidComponents: {
    FormItem,
    FormGrid,
    FormTab,
    TabPane,
    FormCollapse,
    CollapsePanel,
    Column,
    FormStep,
    StepPane,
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
