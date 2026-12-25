import { FieldNumberOutlined } from '@ant-design/icons'
import { InputNumber as FormvkInputNumber } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerInputNumber = (props: Props) => <FormvkInputNumber {...props} style={{ width: '100%', ...props.style }} />

const Behavior = createBehavior({
  name: 'InputNumber',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'InputNumber',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <FieldNumberOutlined />,
  title: { 'zh-CN': '数字输入', 'en-US': 'InputNumber' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'InputNumber',
        type: 'number',
        title: '数字输入',
        componentProps: { placeholder: '请输入数字', min: 0 },
      },
    },
  ],
})

export const InputNumber = Object.assign(InnerInputNumber, { Behavior, Resource })
