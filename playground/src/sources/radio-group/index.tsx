import { CheckSquareOutlined } from '@ant-design/icons'
import { RadioGroup as FormvkRadioGroup } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerRadioGroup = (props: Props) => <FormvkRadioGroup {...props} />

const Behavior = createBehavior({
  name: 'RadioGroup',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'RadioGroup',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <CheckSquareOutlined />,
  title: { 'zh-CN': '单选组', 'en-US': 'RadioGroup' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'RadioGroup',
        title: '单选组',
        enum: [
          { label: '选项一', value: 'option1' },
          { label: '选项二', value: 'option2' },
          { label: '选项三', value: 'option3' },
        ],
      },
    },
  ],
})

export const RadioGroup = Object.assign(InnerRadioGroup, { Behavior, Resource })
