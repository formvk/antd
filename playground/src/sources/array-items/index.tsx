import { UnorderedListOutlined } from '@ant-design/icons'
import { createBehavior, createResource } from '@formvk/designable-core'

import { pickDataAttributes } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

const InnerArrayItems = (props: MaterialCanvasProps) => (
  <div {...pickDataAttributes(props)} className="df-container-node">
    <div className="df-array">
      <div className="df-array-header">
        <span className="df-array-title">{props.title ?? '数组'}</span>
        <span className="df-array-tag">ArrayItems</span>
      </div>
      <div className="df-array-body">{props.children}</div>
    </div>
  </div>
)

const Behavior = createBehavior({
  name: 'ArrayItems',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'ArrayItems',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Arrays', {
  icon: <UnorderedListOutlined />,
  title: { 'zh-CN': '动态列表', 'en-US': 'ArrayItems' },
  elements: [
    {
      componentName: 'ArrayItems',
      props: {
        type: 'array',
        title: '成员列表',
      },
      children: [
        {
          componentName: 'Object',
          props: { type: 'object' },
          children: [
            {
              componentName: 'Field',
              props: {
                component: 'Input',
                name: 'name',
                title: '姓名',
                required: true,
              },
            },
            {
              componentName: 'Field',
              props: {
                component: 'Input',
                name: 'email',
                title: '邮箱',
              },
            },
          ],
        },
        { componentName: 'Addition', props: { type: 'void', name: 'add', content: '新增成员' } },
      ],
    },
  ],
})

export const ArrayItems = Object.assign(InnerArrayItems, { Behavior, Resource })
