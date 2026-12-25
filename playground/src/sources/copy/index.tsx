import { createBehavior } from '@formvk/designable-core'

import { OperationPreview, pickDataAttributes } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

const InnerCopy = (props: MaterialCanvasProps) => (
  <div {...pickDataAttributes(props)} className="df-op-node">
    <OperationPreview name="Copy" content={props.content} />
  </div>
)

const Behavior = createBehavior({
  name: 'Copy',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Copy',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

export const Copy = Object.assign(InnerCopy, { Behavior })
