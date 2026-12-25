import { TableOutlined } from '@ant-design/icons'
import { createBehavior, createResource } from '@formvk/designable-core'

import { pickDataAttributes } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

const InnerArrayTable = (props: MaterialCanvasProps) => (
  <div {...pickDataAttributes(props)} className="df-container-node">
    <div className="df-array">
      <div className="df-array-header">
        <span className="df-array-title">{props.title ?? '数组'}</span>
        <span className="df-array-tag">ArrayTable</span>
      </div>
      <div className="df-array-body">{props.children}</div>
    </div>
  </div>
)

const Behavior = createBehavior({
  name: 'ArrayTable',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'ArrayTable',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Arrays', {
  icon: <TableOutlined />,
  title: { 'zh-CN': '表格列表', 'en-US': 'ArrayTable' },
  elements: [
    {
      componentName: 'ArrayTable',
      props: {
        type: 'array',
        title: '成员表格',
        componentProps: { pagination: { pageSize: 5 } },
      },
      children: [
        {
          componentName: 'Object',
          props: { type: 'object' },
          children: [
            {
              componentName: 'Column',
              props: { type: 'void', name: 'name', title: '姓名', componentProps: { width: 180 } },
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
              ],
            },
            {
              componentName: 'Column',
              props: { type: 'void', name: 'email', title: '邮箱', componentProps: { width: 240 } },
              children: [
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
            {
              componentName: 'Operations',
              props: {
                type: 'void',
                name: 'operations',
                title: '操作',
                componentProps: { width: 160, fixed: 'right' },
              },
              children: [
                { componentName: 'Remove', props: { type: 'void', name: 'remove', content: '删除' } },
                { componentName: 'MoveUp', props: { type: 'void', name: 'moveUp' } },
                { componentName: 'MoveDown', props: { type: 'void', name: 'moveDown' } },
              ],
            },
          ],
        },
        { componentName: 'ArrayTableAddition', props: { type: 'void', name: 'add', content: '新增一行' } },
      ],
    },
  ],
})

export const ArrayTable = Object.assign(InnerArrayTable, { Behavior, Resource })
