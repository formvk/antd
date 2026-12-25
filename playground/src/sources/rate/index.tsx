import { StarOutlined } from '@ant-design/icons'
import { Rate as FormvkRate } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerRate = (props: Props) => <FormvkRate {...props} />

const Behavior = createBehavior({
  name: 'Rate',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'Rate',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <StarOutlined />,
  title: { 'zh-CN': '评分', 'en-US': 'Rate' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'Rate',
        type: 'number',
        title: '评分',
        componentProps: { count: 5 },
      },
    },
  ],
})

export const Rate = Object.assign(InnerRate, { Behavior, Resource })
