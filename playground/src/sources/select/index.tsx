import { UnorderedListOutlined } from '@ant-design/icons'
import { Select as FormvkSelect } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerSelect = (props: Props) => <FormvkSelect {...props} style={{ width: '100%', ...props.style }} />

const Behavior = createBehavior({
  name: 'Select',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'Select',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <UnorderedListOutlined />,
  title: { 'zh-CN': '下拉选择', 'en-US': 'Select' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'Select',
        title: '下拉选择',
        enum: [
          { label: '选项一', value: 'option1' },
          { label: '选项二', value: 'option2' },
          { label: '选项三', value: 'option3' },
        ],
        componentProps: { placeholder: '请选择', allowClear: true },
      },
    },
  ],
})

export const Select = Object.assign(InnerSelect, { Behavior, Resource })
