import { createBehavior } from '@formvk/designable-core'

import { OperationPreview, pickDataAttributes } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

const InnerRemove = (props: MaterialCanvasProps) => (
  <div {...pickDataAttributes(props)} className="df-op-node">
    <OperationPreview name="Remove" content={props.content} />
  </div>
)

const Behavior = createBehavior({
  name: 'Remove',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Remove',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

export const Remove = Object.assign(InnerRemove, { Behavior })
