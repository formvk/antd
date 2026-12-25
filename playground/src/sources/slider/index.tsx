import { SlidersOutlined } from '@ant-design/icons'
import { Slider as FormvkSlider } from '@formvk/antd'
import { createBehavior, createResource } from '@formvk/designable-core'

import { locale } from './locale'
import { schema } from './schema'

type Props = Record<string, any>

const InnerSlider = (props: Props) => <FormvkSlider {...props} />

const Behavior = createBehavior({
  name: 'Slider',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Field' && node.props.component === 'Slider',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

const Resource = createResource('Inputs', {
  icon: <SlidersOutlined />,
  title: { 'zh-CN': '滑块', 'en-US': 'Slider' },
  elements: [
    {
      componentName: 'Field',
      props: {
        component: 'Slider',
        type: 'number',
        title: '滑块',
        componentProps: { min: 0, max: 100 },
      },
    },
  ],
})

export const Slider = Object.assign(InnerSlider, { Behavior, Resource })
