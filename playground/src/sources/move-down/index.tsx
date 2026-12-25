import { createBehavior } from '@formvk/designable-core'

import { OperationPreview, pickDataAttributes } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

const InnerMoveDown = (props: MaterialCanvasProps) => (
  <div {...pickDataAttributes(props)} className="df-op-node">
    <OperationPreview name="MoveDown" content={props.content} />
  </div>
)

const Behavior = createBehavior({
  name: 'MoveDown',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'MoveDown',
  designerProps: {
    icon: 'node',
    propsSchema: schema,
  },
  designerLocales: locale,
})

export const MoveDown = Object.assign(InnerMoveDown, { Behavior })
