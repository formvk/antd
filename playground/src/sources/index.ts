import type { IDesignerComponents } from '@formvk/designable-react'

import { Addition } from './addition'
import { ArrayItems } from './array-items'
import { ArrayTable } from './array-table'
import { ArrayTableAddition } from './array-table-addition'
import { Button } from './button'
import { Cascader } from './cascader'
import { CheckboxGroup } from './checkbox-group'
import { Column } from './column'
import { Copy } from './copy'
import { DatePicker } from './date-picker'
import { Field } from './field'
import { Form } from './form'
import { FormGrid } from './form-grid'
import { FormLayout } from './form-layout'
import { GridColumn } from './grid-column'
import { Index } from './index/index'
import { Input } from './input'
import { InputNumber } from './input-number'
import { MoveDown } from './move-down'
import { MoveUp } from './move-up'
import { Object } from './object'
import { Operations } from './operations'
import { RadioGroup } from './radio-group'
import { Rate } from './rate'
import { Remove } from './remove'
import { Select } from './select'
import { Slider } from './slider'
import { Space } from './space'
import { Switch } from './switch'
import { TextArea } from './text-area'
import { TimePicker } from './time-picker'
import { TreeSelect } from './tree-select'

/**
 * 设计器组件注册表（对齐 pindjs designable）：
 * - 字段节点 componentName 为 `Field`，由 Field 物料把 node.props 组装为 schema 后交给 RecursionField 渲染；
 * - 容器 / 结构节点仍使用组件名作为 componentName；
 * - 每个物料文件导出 Object.assign(InnerX, { Behavior, Resource })，注册表同时提供
 *   Field 字段渲染入口与各物料控件，ComponentTreeWidget 据此注册 Behavior 并渲染画布。
 */
export const designerComponents: IDesignerComponents = {
  Input,
  TextArea,
  InputNumber,
  Select,
  RadioGroup,
  CheckboxGroup,
  Switch,
  Slider,
  Rate,
  DatePicker,
  TimePicker,
  Cascader,
  TreeSelect,
  Button,
  FormGrid,
  GridColumn,
  FormLayout,
  Space,
  Form,
  Object,
  Field,
  ArrayItems,
  ArrayTable,
  Column,
  Operations,
  Addition,
  ArrayTableAddition,
  Remove,
  Copy,
  MoveUp,
  MoveDown,
  Index,
}

/** 物料面板资源：按固定顺序扁平汇聚 18 个组件的 .Resource（createResource 返回数组）。 */
export const designerResources = [
  ...(Input.Resource ?? []),
  ...(TextArea.Resource ?? []),
  ...(InputNumber.Resource ?? []),
  ...(Select.Resource ?? []),
  ...(RadioGroup.Resource ?? []),
  ...(CheckboxGroup.Resource ?? []),
  ...(Switch.Resource ?? []),
  ...(Slider.Resource ?? []),
  ...(Rate.Resource ?? []),
  ...(DatePicker.Resource ?? []),
  ...(TimePicker.Resource ?? []),
  ...(Cascader.Resource ?? []),
  ...(TreeSelect.Resource ?? []),
  ...(FormGrid.Resource ?? []),
  ...(FormLayout.Resource ?? []),
  ...(Space.Resource ?? []),
  ...(ArrayItems.Resource ?? []),
  ...(ArrayTable.Resource ?? []),
]
