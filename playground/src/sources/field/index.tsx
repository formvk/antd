import { FormItem } from '@formvk/antd'
import { createBehavior } from '@formvk/designable-core'
import { observer, useComponents, useTreeNode } from '@formvk/designable-react'
import { RecursionField, useForm } from '@formvk/react'
import type { ISchema } from '@formvk/schema'
import { useEffect, useMemo } from 'react'

import { pickDataAttributes } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

/** 字段节点渲染入口：把节点 props 组装为 schema，交给 RecursionField 渲染。 */
const InnerField = observer((props: ISchema) => {
  const node = useTreeNode()
  const components = useComponents()
  const form = useForm()
  const componentName = typeof props.component === 'string' && props.component ? props.component : 'Input'
  const Control = components[componentName]

  const title = props.title
  const decorator = props.decorator
  const hasDecorator = decorator !== null && decorator !== false && (decorator !== undefined || title !== undefined)
  const componentProps = props.componentProps as Record<string, unknown> | undefined
  const decoratorProps = props.decoratorProps as Record<string, unknown> | undefined
  const dataAttrs = pickDataAttributes(props)
  const dataAttrsKey = JSON.stringify(dataAttrs)

  const fieldSchema = useMemo<ISchema>(() => {
    return {
      type: props.type ?? 'string',
      name: node.id,
      ...(title !== undefined ? { title } : {}),
      ...(props.description !== undefined ? { description: props.description } : {}),
      ...(props.required !== undefined ? { required: Boolean(props.required) } : {}),
      ...(props.default !== undefined ? { default: props.default } : {}),
      ...(props.enum !== undefined ? { enum: props.enum } : {}),
      component: Control,
      ...(componentProps ? { componentProps } : {}),
      ...(hasDecorator ? { decorator: FormItem, decoratorProps: { ...(decoratorProps ?? {}), ...dataAttrs } } : {}),
    }
    // dataAttrs 以序列化 key 作为依赖，避免每次渲染生成新对象导致重复重建字段
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    node.id,
    props.type,
    title,
    props.description,
    props.required,
    props.default,
    props.enum,
    Control,
    componentProps,
    decoratorProps,
    hasDecorator,
    dataAttrsKey,
  ])

  // schema 变化时先销毁旧字段，ReactiveField 感知 form.fields 变化后会按新 schema 重建字段
  useEffect(() => {
    return () => {
      form.fields[node.id]?.destroy(false)
    }
  }, [form, node.id, fieldSchema])

  return <RecursionField schema={fieldSchema} name={node.id} />
})

const Behavior = createBehavior({
  name: 'Field',
  // 公共基础行为：为所有节点提供公共 designerLocales；
  // 仅无 component 的兜底 Field 节点使用兜底 schema，具体字段物料由各自 Behavior 提供。
  selector: () => true,
  designerProps: node =>
    node.componentName === 'Field' && !node.props.component
      ? {
          icon: 'node',
          propsSchema: schema,
        }
      : {},
  designerLocales: locale,
})

export const Field = Object.assign(InnerField, { Behavior })
