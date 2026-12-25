import { NumberOutlined } from '@ant-design/icons'
import { createBehavior, createResource } from '@formvk/designable-core'
import type { CSSProperties } from 'react'

import { ContainerFrame } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

const InnerSpace = (props: MaterialCanvasProps) => {
  const componentProps = props.componentProps ?? {}
  const direction = componentProps.direction ?? 'horizontal'
  const size = componentProps.size ?? 'small'
  const gap = typeof size === 'number' ? size : size === 'large' ? 16 : size === 'middle' ? 12 : 8
  const bodyStyle: CSSProperties = {
    flexDirection: direction === 'vertical' ? 'column' : 'row',
    gap,
  }
  return <ContainerFrame {...props} bodyClassName="df-space" bodyStyle={bodyStyle} />
}

const Behavior = createBehavior({
  name: 'Space',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Space',
  designerProps: {
    droppable: true,
    icon: 'node',
    propsSchema: schema,
    allowAppend: () => true,
  },
  designerLocales: locale,
})

const Resource = createResource('Layouts', {
  icon: <NumberOutlined />,
  title: { 'zh-CN': '间距容器', 'en-US': 'Space' },
  elements: [
    {
      componentName: 'Space',
      props: {
        type: 'void',
        componentProps: { size: 'middle' },
      },
      children: [{ componentName: 'Button', props: { type: 'void', content: '操作按钮' } }],
    },
  ],
})

export const Space = Object.assign(InnerSpace, { Behavior, Resource })
