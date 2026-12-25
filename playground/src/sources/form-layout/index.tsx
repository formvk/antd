import { ColumnHeightOutlined } from '@ant-design/icons'
import { createBehavior, createResource } from '@formvk/designable-core'

import { ContainerFrame } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

const InnerFormLayout = (props: MaterialCanvasProps) => {
  const layout = props.componentProps?.layout ?? 'vertical'
  return <ContainerFrame {...props} bodyClassName={`df-layout df-layout-${layout}`} />
}

const Behavior = createBehavior({
  name: 'FormLayout',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'FormLayout',
  designerProps: {
    droppable: true,
    icon: 'node',
    propsSchema: schema,
    allowAppend: () => true,
  },
  designerLocales: locale,
})

const Resource = createResource('Layouts', {
  icon: <ColumnHeightOutlined />,
  title: { 'zh-CN': '表单布局', 'en-US': 'FormLayout' },
  elements: [
    {
      componentName: 'FormLayout',
      props: {
        type: 'void',
        componentProps: { layout: 'vertical' },
      },
      children: [
        {
          componentName: 'Field',
          props: {
            component: 'TextArea',
            title: '备注',
            componentProps: { rows: 3 },
          },
        },
      ],
    },
  ],
})

export const FormLayout = Object.assign(InnerFormLayout, { Behavior, Resource })
