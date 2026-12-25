import { CalendarOutlined } from '@ant-design/icons'
import { DatePicker as FormvkDatePicker } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerDatePicker = (props: Props) => <FormvkDatePicker {...props} style={{ width: '100%', ...props.style }} />

const Behavior = createBehavior({
  name: 'DatePicker',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'DatePicker',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <CalendarOutlined />,
  title: { 'zh-CN': '日期', 'en-US': 'DatePicker' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'DatePicker',
        type: 'date',
        title: '日期',
      },
    },
  ],
})

export const DatePicker = Object.assign(InnerDatePicker, { Behavior, Resource })
