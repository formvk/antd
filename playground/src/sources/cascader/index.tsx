import { ApartmentOutlined } from '@ant-design/icons'
import { Cascader as FormvkCascader } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerCascader = (props: Props) => <FormvkCascader {...props} style={{ width: '100%', ...props.style }} />

const Behavior = createBehavior({
  name: 'Cascader',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'Cascader',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <ApartmentOutlined />,
  title: { 'zh-CN': '级联选择', 'en-US': 'Cascader' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'Cascader',
        title: '级联选择',
        componentProps: {
          placeholder: '请选择',
          options: [
            {
              value: 'zhejiang',
              label: '浙江',
              children: [{ value: 'hangzhou', label: '杭州' }],
            },
          ],
        },
      },
    },
  ],
})

export const Cascader = Object.assign(InnerCascader, { Behavior, Resource })
