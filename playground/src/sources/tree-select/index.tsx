import { ApartmentOutlined } from '@ant-design/icons'
import { TreeSelect as FormvkTreeSelect } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerTreeSelect = (props: Props) => <FormvkTreeSelect {...props} style={{ width: '100%', ...props.style }} />

const Behavior = createBehavior({
  name: 'TreeSelect',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'TreeSelect',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <ApartmentOutlined />,
  title: { 'zh-CN': '树选择', 'en-US': 'TreeSelect' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'TreeSelect',
        title: '树选择',
        componentProps: {
          placeholder: '请选择',
          treeData: [
            {
              value: 'parent',
              title: '父节点',
              children: [{ value: 'child', title: '子节点' }],
            },
          ],
        },
      },
    },
  ],
})

export const TreeSelect = Object.assign(InnerTreeSelect, { Behavior, Resource })
