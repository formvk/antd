import type { TreeNode } from '@formvk/designable-core'
import { useSelectedNode } from '@formvk/designable-react'
import { TreeSelect } from 'antd'
import type { TreeSelectProps } from 'antd'
import React from 'react'
import type { ReactNode } from 'react'

export interface IPathSelectorProps extends Omit<TreeSelectProps<any>, 'onChange'> {
  value?: string
  onChange?: (value: string, node?: TreeNode) => void
  style?: React.CSSProperties
  className?: string
}

const transformDataSource = (node: TreeNode) => {
  const currentNode = node
  const dots = (count: number) => {
    let result = ''
    for (let i = 0; i < count; i++) {
      result += '.'
    }
    return result
  }
  const targetPath = (parentNode: TreeNode, targetNode: TreeNode) => {
    const path: string[] = []
    const collect = (current: TreeNode) => {
      if (current && current !== parentNode) {
        path.push(current.props.name || current.id)
      } else if (current) {
        collect(current.parent)
      }
    }
    collect(targetNode)
    return path.reverse().join('.')
  }
  const hasNoVoidChildren = (current: TreeNode): boolean => {
    return !!current.children?.some(childNode => {
      if (childNode.props.type !== 'void' && childNode !== currentNode) return true
      return hasNoVoidChildren(childNode)
    })
  }
  const findRoot = (target: TreeNode): TreeNode => {
    if (!target?.parent) return target
    if (target.parent.componentName !== target.componentName) return target.parent
    return findRoot(target.parent)
  }
  const findArrayParent = (child: TreeNode) => {
    if (!child?.parent) return
    if (child.parent.props.type === 'array') return child.parent
    if (child.parent === root) return
    return findArrayParent(child.parent)
  }
  const transformRelativePath = (arrayNode: TreeNode, targetNode: TreeNode) => {
    if (targetNode.depth === currentNode.depth) return `.${targetNode.props.name || targetNode.id}`
    return `${dots(currentNode.depth - arrayNode.depth)}[].${targetPath(arrayNode, targetNode)}`
  }
  interface IChildren {
    label: ReactNode
    value: ReactNode
    node: TreeNode
    children: IChildren[]
  }

  const transformChildren = (children: TreeNode[], path: string[] = []): IChildren[] => {
    return children.reduce<IChildren[]>((buf, child) => {
      if (child === currentNode) return buf
      if (child.props.type === 'array' && !child.contains(currentNode)) return buf
      if (child.props.type === 'void' && !hasNoVoidChildren(child)) return buf
      const currentPath = path.concat(child.props.name || child.id)
      const arrayNode = findArrayParent(child)
      const label =
        child.props.title || child.props.componentProps?.title || child.props.name || child.designerProps.title
      const value = arrayNode ? transformRelativePath(arrayNode, child) : currentPath.join('.')
      return buf.concat({
        label,
        value,
        node: child,
        children: transformChildren(child.children, currentPath),
      })
    }, [])
  }
  const root = findRoot(node)
  if (root) {
    return transformChildren(root.children)
  }
  return []
}

export const PathSelector: React.FC<IPathSelectorProps> = props => {
  const baseNode = useSelectedNode()
  const dataSource = transformDataSource(baseNode as TreeNode)
  const findNode = (nodes: any[], value: string): TreeNode | undefined => {
    for (let i = 0; i < nodes.length; i++) {
      const item = nodes[i]
      if (item.value === value) return item.node
      if (item.children?.length) {
        const fondedChild: TreeNode | undefined = findNode(item.children, value)
        if (fondedChild) return fondedChild
      }
    }
    return undefined
  }
  return (
    <TreeSelect
      {...props}
      onChange={value => {
        props.onChange?.(value, findNode(dataSource, value))
      }}
      treeDefaultExpandAll
      treeData={dataSource as any}
    />
  )
}
