import cls from 'classnames'
import type { CSSProperties } from 'react'

/** 表单语义化部位，与 antd Form 的 classNames / styles 键保持一致 */
export interface IFormSemanticClassNames {
  root?: string
  label?: string
  content?: string
  help?: string
  helpItem?: string
  extra?: string
}

export interface IFormSemanticStyles {
  root?: CSSProperties
  label?: CSSProperties
  content?: CSSProperties
  help?: CSSProperties
  helpItem?: CSSProperties
  extra?: CSSProperties
}

type SemanticKey = keyof IFormSemanticClassNames

const semanticKeys: SemanticKey[] = ['root', 'label', 'content', 'help', 'helpItem', 'extra']

/** 合并两层语义类名，同名部位取并集 */
export const mergeFormClassNames = (
  base?: IFormSemanticClassNames,
  own?: IFormSemanticClassNames
): IFormSemanticClassNames | undefined => {
  if (!base && !own) return undefined
  const merged: IFormSemanticClassNames = {}
  semanticKeys.forEach(key => {
    const className = cls(base?.[key], own?.[key])
    if (className) {
      merged[key] = className
    }
  })
  return merged
}

/** 合并两层语义样式，同名部位以 own 覆盖 base */
export const mergeFormStyles = (
  base?: IFormSemanticStyles,
  own?: IFormSemanticStyles
): IFormSemanticStyles | undefined => {
  if (!base && !own) return undefined
  const merged: IFormSemanticStyles = {}
  semanticKeys.forEach(key => {
    if (base?.[key] || own?.[key]) {
      merged[key] = { ...base?.[key], ...own?.[key] }
    }
  })
  return merged
}

/** root 只作用于当前表单根节点，不下发给字段 */
export const stripFormSemanticRoot = <T extends { root?: unknown }>(value?: T): T | undefined => {
  if (!value) return undefined
  const rest = { ...value }
  delete rest.root
  return rest
}
