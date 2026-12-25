import { createBehavior } from '@formvk/designable-core'

import { pickDataAttributes } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

const InnerColumn = (props: MaterialCanvasProps) => (
  <div {...pickDataAttributes(props)} className="df-container-node">
    <div className="df-marker">
      {props.title ? <div className="df-marker-header">{props.title}</div> : null}
      <div className="df-marker-body">{props.children}</div>
    </div>
  </div>
)

const Behavior = createBehavior({
  name: 'Column',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Column',
  designerProps: {
    droppable: true,
    icon: 'node',
    propsSchema: schema,
    allowAppend: () => true,
  },
  designerLocales: locale,
})

export const Column = Object.assign(InnerColumn, { Behavior })
