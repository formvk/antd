import {
  Addition,
  ArrayItems,
  ArrayItemsItem,
  ArrayTable,
  ArrayTableAddition,
  FormCollapse,
  MoveDown,
  MoveUp,
  Remove,
  SortHandle,
  createFormCollapse,
  Input as FormvkInput,
} from '@formvk/antd'
import { Input as AntInput } from 'antd'
import React from 'react'

import { schemaComponents } from '../schemaComponents'
import { SchemaField as SettingsSchemaField } from '../SchemaField'

/**
 * FormVK 内核通过 FormPath.getIn(components, 'ArrayTable.Column') 解析点状
 * 组件名，因此需要在组件对象上挂载静态子组件（Formily 时代由 antd-v5 桥接包
 * 自带）。这里统一补齐 setter 蓝本 schema 使用到的全部点状组件。
 */
const PassThrough: React.FC<React.PropsWithChildren<Record<string, any>>> = ({ children }) => <>{children}</>
PassThrough.displayName = 'SchemaPassThrough'

const InputAdapter: any = (props: Record<string, any>) => <FormvkInput {...(props as any)} />
InputAdapter.TextArea = AntInput.TextArea
InputAdapter.displayName = 'InputWithTextArea'

const ArrayItemsWithStatics: any = Object.assign(ArrayItems, {
  Item: ArrayItemsItem,
  Remove,
  Addition,
  SortHandle,
  MoveDown,
  MoveUp,
})

const ArrayTableWithStatics: any = Object.assign(ArrayTable, {
  Column: PassThrough,
  Addition: ArrayTableAddition,
  Remove,
})

const FormCollapseWithStatics: any = Object.assign(FormCollapse, {
  CollapsePanel: PassThrough,
  createFormCollapse,
})

export const SetterComponents: Record<string, React.ComponentType<any>> = {
  ...schemaComponents,
  Input: InputAdapter,
  ArrayItems: ArrayItemsWithStatics,
  ArrayTable: ArrayTableWithStatics,
  FormCollapse: FormCollapseWithStatics,
}

export interface SetterSchemaFieldProps {
  schema?: any
  components?: Record<string, React.ComponentType<any>>
  scope?: Record<string, any>
  name?: string | number
  basePath?: any
  [key: string]: any
}

export const SetterSchemaField: React.FC<SetterSchemaFieldProps> = ({ components, ...props }) => {
  const mergedComponents = React.useMemo(() => ({ ...SetterComponents, ...(components ?? {}) }), [components])
  return <SettingsSchemaField {...(props as any)} components={mergedComponents} />
}
