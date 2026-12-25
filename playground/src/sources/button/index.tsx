import { createBehavior } from '@formvk/designable-core'

import { BareNode } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

/** 虚空按钮：带 content 文本，无数据字段。 */
const InnerButton = (props: MaterialCanvasProps) => (
  <BareNode {...props} className="df-button-node">
    <button type="button" className="df-mock-button">
      {typeof props.content === 'string' ? props.content : (props.title ?? '按钮')}
    </button>
  </BareNode>
)

const Behavior = createBehavior({
  name: 'Button',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Button',
  designerProps: {
    icon: 'node',
  },
  designerLocales: locale,
})

export const Button = Object.assign(InnerButton, { Behavior })
