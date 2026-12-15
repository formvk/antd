import type { CollapsePanelProps } from 'antd/es/collapse'
import type { StepsProps } from 'antd/es/steps'
import type { ColumnProps } from 'antd/es/table'
import type { TabPaneProps } from 'antd/es/tabs'
import type { FC, PropsWithChildren } from 'react'

export type ICollapsePanelProps = CollapsePanelProps

export type IColumnProps = ColumnProps<any>

/** 操作列与 Column 一样读取 antd 列属性（width / fixed 等） */
export type IOperationsProps = ColumnProps<any>

export interface ITabPaneProps extends TabPaneProps {
  /** 面板标识 */
  key: string | number
}

export type IStepPaneProps = NonNullable<StepsProps['items']>[number]

/**
 * 折叠面板结构标记。
 * 实际面板由 FormCollapse / ArrayCollapse 读取 schema 后渲染，这里只透传 children。
 */
export const CollapsePanel: FC<PropsWithChildren<ICollapsePanelProps>> = props => props.children
CollapsePanel.displayName = 'CollapsePanel'

/**
 * 表格列结构标记。
 * 实际列由 ArrayTable / SelectTable 读取 schema 后渲染，这里不产出任何内容。
 */
export const Column: FC<IColumnProps> = () => null
Column.displayName = 'Column'

/**
 * 表格操作列结构标记。
 * ArrayTable 会把 properties 中的删除 / 上移 / 下移 / 复制等操作聚合成一列。
 */
export const Operations: FC<PropsWithChildren<IOperationsProps>> = props => props.children
Operations.displayName = 'Operations'

/**
 * 标签页面板结构标记。
 * 实际面板由 FormTab 读取 schema 后渲染，这里只透传 children。
 */
export const TabPane: FC<PropsWithChildren<ITabPaneProps>> = props => props.children
TabPane.displayName = 'TabPane'

/**
 * 步骤面板结构标记。
 * 实际步骤由 FormStep 读取 schema 后渲染，这里只透传 children。
 */
export const StepPane: FC<PropsWithChildren<IStepPaneProps>> = props => props.children
StepPane.displayName = 'StepPane'
