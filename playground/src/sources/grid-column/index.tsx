import { createBehavior } from '@formvk/designable-core'

import { ContainerFrame } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

const InnerGridColumn = (props: MaterialCanvasProps) => {
  const componentProps = props.componentProps ?? {}
  const span = componentProps.gridSpan ?? componentProps.span
  return (
    <ContainerFrame
      {...props}
      bodyClassName="df-grid-col"
      bodyStyle={span ? { gridColumn: `span ${span}` } : undefined}
    />
  )
}

const Behavior = createBehavior({
  name: 'GridColumn',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'GridColumn',
  designerProps: {
    droppable: true,
    icon: 'node',
    propsSchema: schema,
    allowAppend: () => true,
  },
  designerLocales: locale,
})

export const GridColumn = Object.assign(InnerGridColumn, { Behavior })
