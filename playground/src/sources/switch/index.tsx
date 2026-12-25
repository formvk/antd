import { SwitcherOutlined } from '@ant-design/icons'
import { Switch as FormvkSwitch } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerSwitch = (props: Props) => <FormvkSwitch {...props} />

const Behavior = createBehavior({
  name: 'Switch',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'Switch',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <SwitcherOutlined />,
  title: { 'zh-CN': '开关', 'en-US': 'Switch' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'Switch',
        type: 'boolean',
        title: '开关',
        default: false,
      },
    },
  ],
})

export const Switch = Object.assign(InnerSwitch, { Behavior, Resource })
