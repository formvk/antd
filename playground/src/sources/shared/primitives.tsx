import { DeleteOutlined, DownOutlined, PlusOutlined, UpOutlined } from '@ant-design/icons'
import type { CSSProperties, ReactNode } from 'react'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

/** 画布组件统一入参：框架会注入 node.props 与 data-designer-node-id。 */
export interface MaterialCanvasProps {
  type?: string
  name?: string | number
  title?: string
  description?: string
  required?: boolean | string
  component?: string
  content?: ReactNode
  componentProps?: Record<string, any>
  enum?: Array<{ label?: ReactNode; value?: unknown }>
  children?: ReactNode
  className?: string
  style?: CSSProperties
  [key: string]: unknown
}

export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ')

/** 只把 data-* 属性（框架注入的节点 id）透传到真实 DOM。 */
export const pickDataAttributes = (props: object): Record<string, unknown> => {
  const result: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith('data-')) result[key] = value
  }
  return result
}

export const NodeLabel = ({
  title,
  required,
  container,
}: {
  title?: ReactNode
  required?: boolean | string
  container?: boolean
}) => {
  if (!title && required === undefined) return null
  return (
    <div className={cx('df-node-label', container && 'df-container-label')}>
      {required ? <span className="df-node-required">*</span> : null}
      <span className="df-node-title">{title || '未命名'}</span>
    </div>
  )
}

/** 容器类物料的统一外壳：可选标题 + children。 */
export const ContainerFrame = (
  props: MaterialCanvasProps & {
    children?: ReactNode
    bodyClassName?: string
    bodyStyle?: CSSProperties
  }
) => {
  const { title, required, children, className, bodyClassName, bodyStyle } = props
  return (
    <div {...pickDataAttributes(props)} className={cx('df-container-node', className)}>
      {title ? <NodeLabel title={title} required={required} container /> : null}
      {bodyClassName ? (
        <div className={bodyClassName} style={bodyStyle}>
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  )
}

/** 仅透传 data-* 与 className 的裸节点外壳（操作按钮、模拟按钮等）。 */
export const BareNode = (props: MaterialCanvasProps & { children?: ReactNode; className?: string }) => {
  const { children, className } = props
  return (
    <div {...pickDataAttributes(props)} className={className}>
      {children}
    </div>
  )
}

/** 数组操作按钮的静态外观（真实运行态由 @formvk/antd 数组组件提供）。 */
export const OperationPreview = ({ name, content }: { name: string; content?: ReactNode }) => {
  const text = typeof content === 'string' ? content : undefined

  if (name === 'Addition' || name === 'ArrayTableAddition') {
    return (
      <div className="df-op-add">
        <PlusOutlined />
        <span>{text ?? '新增'}</span>
      </div>
    )
  }
  if (name === 'Remove') {
    return (
      <span className="df-op-icon df-op-danger" title={text ?? '删除'}>
        <DeleteOutlined />
        {text ? <span className="df-op-text">{text}</span> : null}
      </span>
    )
  }
  if (name === 'MoveUp') {
    return (
      <span className="df-op-icon" title="上移">
        <UpOutlined />
      </span>
    )
  }
  if (name === 'MoveDown') {
    return (
      <span className="df-op-icon" title="下移">
        <DownOutlined />
      </span>
    )
  }
  if (name === 'Copy') {
    return <span className="df-op-chip">{text ?? '复制'}</span>
  }
  if (name === 'Index') {
    return <span className="df-op-index">#</span>
  }
  return <span className="df-op-chip">{name}</span>
}
