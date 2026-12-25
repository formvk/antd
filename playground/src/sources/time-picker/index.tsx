import { CalendarOutlined } from '@ant-design/icons'
import { TimePicker as FormvkTimePicker } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerTimePicker = (props: Props) => <FormvkTimePicker {...props} style={{ width: '100%', ...props.style }} />

const Behavior = createBehavior({
  name: 'TimePicker',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'TimePicker',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <CalendarOutlined />,
  title: { 'zh-CN': '时间', 'en-US': 'TimePicker' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'TimePicker',
        title: '时间',
      },
    },
  ],
})

export const TimePicker = Object.assign(InnerTimePicker, { Behavior, Resource })
