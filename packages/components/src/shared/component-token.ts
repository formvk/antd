import type { CSSProperties } from 'react'

/** FormItem 组件 token */
export interface FormItemToken {
  /** 必填项标记颜色 */
  labelRequiredMarkColor: string
  /** 标签颜色 */
  labelColor: string
  /** 标签字体大小 */
  labelFontSize: number
  /** 标签高度 */
  labelHeight: number
  /** 标签冒号前间距 */
  labelColonMarginInlineStart: number
  /** 标签冒号后间距 */
  labelColonMarginInlineEnd: number
  /** 表单项间距 */
  itemMarginBottom: number
  /** 垂直布局标签内边距 */
  verticalLabelPadding: CSSProperties['padding']
}

/** Help 组件 token */
export interface FormHelpToken {
  /** 默认帮助文本颜色 */
  helpColor: string
  /** 错误态帮助文本颜色 */
  helpErrorColor: string
  /** 警告态帮助文本颜色 */
  helpWarningColor: string
  /** 成功态帮助文本颜色 */
  helpSuccessColor: string
}

/** ArrayBase 组件 token */
export interface ArrayBaseToken {
  /** 拖拽手柄颜色 */
  sortHandleColor: string
  /** Copy / Remove / MoveUp / MoveDown 按钮内边距 */
  actionPadding: string
}

/** ArrayItems 组件 token */
export interface ArrayItemsToken {
  /** 卡片式条目间距 */
  itemMarginBottom: number
  /** 卡片式条目内边距 */
  itemPadding: CSSProperties['padding']
}

/** ArrayCards 组件 token */
export interface ArrayCardsToken {
  /** 条目间距 */
  itemMarginBottom: number
}

/** ArrayCollapse 组件 token */
export interface ArrayCollapseToken {
  /** 条目间距 */
  itemMarginBottom: number
}

/** ArrayTable 组件 token */
export interface ArrayTableToken {
  /** 单元格内帮助信息背景色 */
  helpBackgroundColor: string
  /** 单元格内帮助信息圆角 */
  helpBorderRadius: number
  /** 单元格内帮助信息阴影 */
  helpShadow: string
}

/** Editable 组件 token */
export interface EditableToken {
  /** 编辑 / 关闭按钮颜色 */
  actionColor: string
}

/** SelectTable 组件 token */
export interface SelectTableToken {
  /** 搜索区域下边距 */
  searchMarginBottom: number
}

/** FormButtonGroup 组件 token */
export interface FormButtonGroupToken {
  /** 吸底操作栏内边距 */
  stickyPadding: CSSProperties['padding']
}

/** PreviewText 暂无组件级 token */
export type PreviewTextToken = Record<never, never>

/** FormGrid 暂无组件级 token */
export type FormGridToken = Record<never, never>

/** 全部组件 token 的扁平合集，供样式函数消费 */
export type AllComponentTokens = Partial<
  FormItemToken &
    FormHelpToken &
    ArrayBaseToken &
    ArrayItemsToken &
    ArrayCardsToken &
    ArrayCollapseToken &
    ArrayTableToken &
    EditableToken &
    SelectTableToken &
    FormButtonGroupToken
>

declare module 'antd/es/theme/interface/components' {
  interface ComponentTokenMap {
    FormItem?: FormItemToken
    FormHelp?: FormHelpToken
    ArrayBase?: ArrayBaseToken
    ArrayItems?: ArrayItemsToken
    ArrayCards?: ArrayCardsToken
    ArrayCollapse?: ArrayCollapseToken
    ArrayTable?: ArrayTableToken
    Editable?: EditableToken
    PreviewText?: PreviewTextToken
    SelectTable?: SelectTableToken
    FormGrid?: FormGridToken
    FormButtonGroup?: FormButtonGroupToken
  }
}
