import { LoadingOutlined } from '@ant-design/icons'
import { isStr } from '@formvk/shared'
import { createElement } from 'react'

/**
 * 判断 schema.component 是否指向某类内置组件（Column / Addition / TabPane 等）。
 *
 * formvk 的 component 有三种形态：
 * 1. 注册名字符串，如 'SelectTable.Column'；
 * 2. 组件引用（函数 / memo / forwardRef 对象），内核 getRawComponent 会直接使用；
 * 3. `{{...}}` 表达式字符串，渲染时才能确定最终组件。
 *
 * 只有字符串能直接做包含判断；组件引用退化为按 displayName / name 做身份匹配，
 * 避免 `component.includes is not a function` 崩溃。表达式字符串按不匹配处理。
 */
export const isComponentOf = (component: unknown, keyword: string): boolean => {
  if (isStr(component)) return component.includes(keyword)
  if (!component) return false
  const named = component as { displayName?: string; name?: string }
  const name = named.displayName || named.name
  return isStr(name) && name.includes(keyword)
}

type ComponentSchema = {
  component?: unknown
}

/** 是否为表格列组件（Column） */
export const isColumnComponent = (schema: ComponentSchema) => isComponentOf(schema?.component, 'Column')

/** 是否为操作列组件（Operations） */
export const isOperationsComponent = (schema: ComponentSchema) => isComponentOf(schema?.component, 'Operations')

/** 是否为默认新增项组件（Addition） */
export const isAdditionComponent = (schema: ComponentSchema) => isComponentOf(schema?.component, 'Addition')

/** 是否为序号组件（Index） */
export const isIndexComponent = (schema: ComponentSchema) => isComponentOf(schema?.component, 'Index')

/** 是否为删除组件（Remove） */
export const isRemoveComponent = (schema: ComponentSchema) => isComponentOf(schema?.component, 'Remove')

/** 是否为复制组件（Copy） */
export const isCopyComponent = (schema: ComponentSchema) => isComponentOf(schema?.component, 'Copy')

/** 是否为上移组件（MoveUp） */
export const isMoveUpComponent = (schema: ComponentSchema) => isComponentOf(schema?.component, 'MoveUp')

/** 是否为下移组件（MoveDown） */
export const isMoveDownComponent = (schema: ComponentSchema) => isComponentOf(schema?.component, 'MoveDown')

/** 是否为操作类组件（新增 / 删除 / 复制 / 上移 / 下移），用于区分内容区与操作区 */
export const isOperationComponent = (schema: ComponentSchema) =>
  isAdditionComponent(schema) ||
  isRemoveComponent(schema) ||
  isCopyComponent(schema) ||
  isMoveDownComponent(schema) ||
  isMoveUpComponent(schema)

/**
 * 字段处于 loading / validating 时，用加载图标替换控件的 suffix。
 * Input / Select / Cascader 等控件的 mapProps 共用，避免各组件重复实现。
 */
export const mapLoadingSuffix = (props: any, field: any) => ({
  ...props,
  suffix: field?.loading || field?.validating ? createElement(LoadingOutlined) : props.suffix,
})
