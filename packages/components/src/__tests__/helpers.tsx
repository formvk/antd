import { createSchemaOptions, SchemaField as BaseSchemaField } from '@formvk/react'
import type { ComponentProps } from 'react'

import {
  ArrayCards,
  ArrayCollapse,
  ArrayItems,
  ArrayTable,
  ArrayTabs,
  AutoComplete,
  Cascader,
  CollapsePanel,
  ColorPicker,
  Column,
  FormCollapse,
  FormGrid,
  FormItem,
  FormStep,
  FormTab,
  Input,
  InputNumber,
  Mentions,
  OTP,
  Rate,
  Search,
  Select,
  SelectTable,
  Slider,
  StepPane,
  TabPane,
  TreeSelect,
} from '../index'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: {
    AutoComplete,
    Cascader,
    ColorPicker,
    Input,
    InputNumber,
    Mentions,
    OTP,
    Rate,
    Search,
    Select,
    Slider,
    TreeSelect,
  },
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
  arrayComponents: { ArrayCards, ArrayCollapse, ArrayItems, ArrayTable, ArrayTabs, SelectTable },
  defaultDecorator: 'FormItem',
})

const SchemaField = (props: ComponentProps<typeof BaseSchemaField>) => (
  <OptionsProvider>
    <BaseSchemaField {...props} />
  </OptionsProvider>
)

export { f, SchemaField }
