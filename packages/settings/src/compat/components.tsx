import {
  Addition,
  ArrayItems,
  ArrayItemsItem,
  ArrayTable,
  ArrayTableAddition,
  FormCollapse,
  FormItem,
  Input as FormvkInput,
  InputNumber,
  MoveDown,
  MoveUp,
  Remove,
  Select,
  SortHandle,
  Switch,
  createFormCollapse,
} from '@formvk/antd'
import { Input as AntInput } from 'antd'
import React from 'react'

import { DrawerSetter } from '../components/DrawerSetter'
import { ValueInput } from '../components/ValueInput'

/**
 * FormVK 内核通过 FormPath.getIn(components, 'ArrayTable.Column') 解析点状
 * 组件名，因此需要在组件对象上挂载静态子组件（Formily 时代由 antd-v5 桥接包
 * 自带）。这里统一补齐 setter 内部 schema 使用到的全部点状组件。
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

/** 设置包内部 Setter schema 使用的组件表。 */
export const SetterComponents: Record<string, React.ComponentType<any>> = {
  FormItem,
  Input: InputAdapter,
  InputNumber,
  Select,
  Switch,
  ArrayItems: ArrayItemsWithStatics,
  ArrayTable: ArrayTableWithStatics,
  FormCollapse: FormCollapseWithStatics,
  DrawerSetter,
  ValueInput,
}
