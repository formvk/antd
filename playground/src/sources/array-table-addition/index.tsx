import { createBehavior } from '@formvk/designable-core'

import { OperationPreview, pickDataAttributes } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

const InnerArrayTableAddition = (props: MaterialCanvasProps) => (
  <div {...pickDataAttributes(props)} className="df-op-node">
    <OperationPreview name="ArrayTableAddition" content={props.content} />
  </div>
)

const Behavior = createBehavior({
  name: 'ArrayTableAddition',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'ArrayTableAddition',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

export const ArrayTableAddition = Object.assign(InnerArrayTableAddition, { Behavior })
