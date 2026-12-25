import { EditOutlined } from '@ant-design/icons'
import { Input as FormvkInput } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerInput = (props: Props) => <FormvkInput {...props} />

const Behavior = createBehavior({
  name: 'Input',
  extends: ['Field'],
  selector: node => node.componentName === 'Field' && node.props.component === 'Input',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <EditOutlined />,
  title: { 'zh-CN': '输入框', 'en-US': 'Input' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'Input',
        title: '输入框',
        componentProps: { placeholder: '请输入' },
      },
    },
  ],
})

export const Input = Object.assign(InnerInput, { Behavior, Resource })
