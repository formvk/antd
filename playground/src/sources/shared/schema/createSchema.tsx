import {
  CollapseItem,
  DataSourceSetter,
  ReactionsSetter,
  ValidatorSetter,
  ValueInput,
} from '@formvk/designable-antd-settings'
import type { SchemaCreatorLike } from '@formvk/schema'

import { f } from '../../../forms/components'
import { CSSStyle } from './cssStyle'
import { FormItem } from './formItem'
import { FormItemSwitcher } from './FormItemSwitcher'
import type { ISchema } from './types'

type SchemaSource = ISchema | SchemaCreatorLike

/**
 * 设置面板字段 schema 工厂，统一使用 forms/components 的 f DSL 声明字段。
 *
 * 设置表单的 values 即 node.props 的深拷贝，因此字段路径直接对应 node.props；
 * 节点显隐等状态使用 FormVK 的 reactions 字段描述。
 * 设置面板控件直接从 @formvk/designable-antd-settings 导入并通过 f.Field({ component }) 引用，
 * 不进入运行态表单的全局组件注册表。
 * 子 schema 保持 creator 不单独执行，由最终顶层 schema 统一展开。
 */

/**
 * 组件/容器属性分组。
 *
 * 设置表单 values 即 node.props，分组按是否传入对应 schema 生成；
 * 装饰器关闭（decorator === null）时隐藏容器属性 / 容器样式分组。
 */
export const createComponentSchema = (
  component?: SchemaSource,
  decorator?: SchemaSource
): Record<string, SchemaSource> => {
  const groups: Record<string, SchemaSource> = {}
  if (component) {
    groups['component-group'] = f.Void(
      {
        componentProps: component,
      },
      { component: CollapseItem }
    )
    groups['component-style-group'] = f.Void(
      {
        'componentProps.style': CSSStyle,
      },
      {
        component: CollapseItem,
        componentProps: { defaultExpand: false },
      }
    )
  }
  if (decorator) {
    const hiddenWhenDecoratorDisabled: ISchema = {
      fulfill: {
        state: {
          hidden: '{{$form.values["decorator"] === null}}',
        },
      },
    }
    groups['decorator-group'] = f.Void(
      {
        decoratorProps: decorator,
      },
      {
        component: CollapseItem,
        componentProps: { defaultExpand: false },
        reactions: hiddenWhenDecoratorDisabled,
      }
    )
    groups['decorator-style-group'] = f.Void(
      {
        'decoratorProps.style': CSSStyle,
      },
      {
        component: CollapseItem,
        componentProps: { defaultExpand: false },
        reactions: hiddenWhenDecoratorDisabled,
      }
    )
  }
  return groups
}

export const createFieldSchema = (component?: SchemaSource, decorator: SchemaSource = FormItem): ISchema => {
  return f.Object({
    'field-group': f.Void(
      {
        name: f.Input(),
        title: f.Input(),
        description: f.TextArea(),
        display: f.Select({
          enum: ['visible', 'hidden', 'none', ''],
          componentProps: {
            defaultValue: 'visible',
          },
        }),
        pattern: f.Select({
          enum: ['editable', 'disabled', 'readOnly', 'readPretty', ''],
          componentProps: {
            defaultValue: 'editable',
          },
        }),
        default: f.Field({ component: ValueInput }),
        enum: f.Field({ component: DataSourceSetter }),
        reactions: f.Field({ component: ReactionsSetter }),
        validator: f.Field({ component: ValidatorSetter, decorator: null } as any),
        required: f.Switch(),
        decorator: f.Field({ component: FormItemSwitcher }),
      },
      { component: CollapseItem }
    ),
    ...createComponentSchema(component, decorator),
  })()
}

export const createVoidFieldSchema = (component?: SchemaSource, decorator: SchemaSource = FormItem): ISchema => {
  const hiddenWhenDecoratorDisabled: ISchema = {
    fulfill: {
      state: {
        hidden: '{{$form.values["decorator"] === null}}',
      },
    },
  }
  return f.Object({
    'field-group': f.Void(
      {
        name: f.Input(),
        title: f.Input({ reactions: hiddenWhenDecoratorDisabled }),
        description: f.TextArea({ reactions: hiddenWhenDecoratorDisabled }),
        display: f.Select({
          enum: ['visible', 'hidden', 'none', ''],
          componentProps: {
            defaultValue: 'visible',
          },
        }),
        pattern: f.Select({
          enum: ['editable', 'disabled', 'readOnly', 'readPretty', ''],
          componentProps: {
            defaultValue: 'editable',
          },
        }),
        reactions: f.Field({ component: ReactionsSetter }),
        decorator: f.Field({
          component: FormItemSwitcher,
        }),
      },
      { component: CollapseItem }
    ),
    ...createComponentSchema(component, decorator),
  })()
}
