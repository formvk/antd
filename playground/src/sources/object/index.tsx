import { createBehavior } from '@formvk/designable-core'

import { pickDataAttributes } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

/**
 * 结构性兜底节点：schema 中无 component 的 object / array（数组元素模板等）。
 * 只负责画布外壳，导出 schema 时不会写入 component。
 *
 * 注意：本地绑定不能直接命名为 `Object`——那会遮蔽全局 Object，
 * 在 CJS 产物顶部的 Object.defineProperty(...) 处触发 TDZ；
 * 因此用 ObjectComponent 作为本地名，再以 `as Object` 保持对外 componentName 导出。
 */
const InnerObject = (props: MaterialCanvasProps) => {
  if (props.type === 'array') {
    return (
      <div {...pickDataAttributes(props)} className="df-container-node">
        <div className="df-array">
          <div className="df-array-header">
            <span className="df-array-title">{props.title ?? '数组'}</span>
            <span className="df-array-tag">Array</span>
          </div>
          <div className="df-array-body">{props.children}</div>
        </div>
      </div>
    )
  }
  return (
    <div {...pickDataAttributes(props)} className="df-container-node">
      <div className="df-object-template">
        <div className="df-object-template-tag">{props.title ? props.title : '对象模板'}</div>
        <div className="df-object-template-body">{props.children}</div>
      </div>
    </div>
  )
}

const Behavior = createBehavior({
  name: 'Object',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Object',
  designerProps: {
    droppable: true,
    icon: 'node',
    propsSchema: schema,
    allowAppend: () => true,
  },
  designerLocales: locale,
})

const ObjectComponent = Object.assign(InnerObject, { Behavior, displayName: 'Object' })

export { ObjectComponent as Object }
