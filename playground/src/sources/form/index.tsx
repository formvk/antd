import { FormLayoutShallowProvider } from '@formvk/antd'
import { createBehavior } from '@formvk/designable-core'
import { observer } from '@formvk/designable-react'
import { createForm, FormProvider } from '@formvk/react'
import { useMemo, useState } from 'react'

import { cx, pickDataAttributes } from '../shared/primitives'
import type { MaterialCanvasProps } from '../shared/primitives'
import { locale } from './locale'
import { schema } from './schema'

// eslint-disable-next-line import/no-unassigned-import
import './style.less'

/** 表单级布局属性：从节点 props 透传给 FormItem（通过 FormLayout 上下文）。 */
const FORM_LAYOUT_KEYS = [
  'layout',
  'colon',
  'size',
  'labelCol',
  'wrapperCol',
  'labelWidth',
  'wrapperWidth',
  'labelAlign',
  'wrapperAlign',
  'labelWrap',
  'wrapperWrap',
  'requiredMark',
  'feedbackLayout',
  'tooltipLayout',
  'fullness',
  'inset',
  'shallow',
  'bordered',
  'variant',
] as const

/** 设计器根节点：对应 FormVK SchemaForm / Form，props 存放表单级配置。 */
const InnerForm = observer((props: MaterialCanvasProps) => {
  // 不使用 designable: true：该模式会跳过 schema reactions，RecursionField 依赖 reactions 写入字段状态
  const [form] = useState(() => createForm())
  const layout = (props.layout as string | undefined) ?? 'vertical'
  const layoutKey = JSON.stringify(FORM_LAYOUT_KEYS.map(key => props[key]))
  const layoutContext = useMemo(() => {
    const context: Record<string, unknown> = {}
    for (const key of FORM_LAYOUT_KEYS) {
      if (props[key] !== undefined) context[key] = props[key]
    }
    context.layout = layout
    return context
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layoutKey, layout])

  return (
    <div
      {...pickDataAttributes(props)}
      className={cx('df-form', `df-form-layout-${layout}`, props.className as string | undefined)}
    >
      <FormProvider form={form}>
        <FormLayoutShallowProvider value={layoutContext as any}>{props.children}</FormLayoutShallowProvider>
      </FormProvider>
    </div>
  )
})

const Behavior = createBehavior({
  name: 'Form',
  extends: ['Field'],
  selector: (node: any) => node.componentName === 'Form',
  designerProps: {
    droppable: true,
    icon: 'outline',
    deletable: false,
    cloneable: false,
    propsSchema: schema,
  },
  designerLocales: locale,
})

export const Form = Object.assign(InnerForm, { Behavior })
