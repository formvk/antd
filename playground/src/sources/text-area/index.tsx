import { ProfileOutlined } from '@ant-design/icons'
import { TextArea as FormvkTextArea } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerTextArea = (props: Props) => <FormvkTextArea {...props} />

const Behavior = createBehavior({
  name: 'TextArea',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'TextArea',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <ProfileOutlined />,
  title: { 'zh-CN': '多行文本', 'en-US': 'TextArea' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'TextArea',
        title: '多行文本',
        componentProps: { placeholder: '请输入多行内容', rows: 4 },
      },
    },
  ],
})

export const TextArea = Object.assign(InnerTextArea, { Behavior, Resource })
