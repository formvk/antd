import { CheckSquareOutlined } from '@ant-design/icons'
import { CheckboxGroup as FormvkCheckboxGroup } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerCheckboxGroup = (props: Props) => <FormvkCheckboxGroup {...props} />

const Behavior = createBehavior({
  name: 'CheckboxGroup',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'CheckboxGroup',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <CheckSquareOutlined />,
  title: { 'zh-CN': '多选组', 'en-US': 'CheckboxGroup' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'CheckboxGroup',
        title: '多选组',
        enum: [
          { label: '选项一', value: 'option1' },
          { label: '选项二', value: 'option2' },
          { label: '选项三', value: 'option3' },
        ],
      },
    },
  ],
})

export const CheckboxGroup = Object.assign(InnerCheckboxGroup, { Behavior, Resource })
