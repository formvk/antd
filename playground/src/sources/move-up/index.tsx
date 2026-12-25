import { createBehavior } from '@formvk/designable-core'

import { OperationPreview, pickDataAttributes } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

const InnerMoveUp = (props: MaterialCanvasProps) => (
  <div {...pickDataAttributes(props)} className="df-op-node">
    <OperationPreview name="MoveUp" content={props.content} />
  </div>
)

const Behavior = createBehavior({
  name: 'MoveUp',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'MoveUp',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

export const MoveUp = Object.assign(InnerMoveUp, { Behavior })
