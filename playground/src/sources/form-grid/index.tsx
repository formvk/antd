import { LayoutOutlined } from '@ant-design/icons'
import { createBehavior, createResource } from '@formvk/designable-core'
import type { CSSProperties } from 'react'

import { ContainerFrame } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

const InnerFormGrid = (props: MaterialCanvasProps) => {
  const componentProps = props.componentProps ?? {}
  const columns = componentProps.minColumns ?? 2
  const bodyStyle: CSSProperties = componentProps.minWidth
    ? { gridTemplateColumns: `repeat(auto-fit, minmax(${componentProps.minWidth}px, 1fr))` }
    : { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }
  return <ContainerFrame {...props} bodyClassName="df-grid" bodyStyle={bodyStyle} />
}

const Behavior = createBehavior({
  name: 'FormGrid',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'FormGrid',
  designerProps: {
    droppable: true,
    icon: 'node',
    propsSchema: schema,
    allowAppend: () => true,
  },
  designerLocales: locale,
})

const Resource = createResource('Layouts', {
  icon: <LayoutOutlined />,
  title: { 'zh-CN': '栅格布局', 'en-US': 'FormGrid' },
  elements: [
    {
      componentName: 'FormGrid',
      props: {
        type: 'void',
        componentProps: { minColumns: 2, maxColumns: 4, minWidth: 160 },
      },
      children: [
        {
          componentName: 'Field',
          props: {
            component: 'Input',
            title: '姓名',
            required: true,
            componentProps: { placeholder: '请输入姓名' },
          },
        },
        {
          componentName: 'Field',
          props: {
            component: 'Input',
            title: '邮箱',
            componentProps: { placeholder: '请输入邮箱' },
          },
        },
      ],
    },
  ],
})

export const FormGrid = Object.assign(InnerFormGrid, { Behavior, Resource })
