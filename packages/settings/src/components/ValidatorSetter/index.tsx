import { isVoidField, createForm, onFieldReact, onFormValuesChange } from '@formvk/core'
import type { ArrayField } from '@formvk/core'
import { TextWidget } from '@formvk/designable-react'
import { FormProvider, SchemaField, observer, useField } from '@formvk/react'
import { toJS } from '@formvk/reactive'
import { Select } from 'antd'
import { useEffect, useMemo, useRef } from 'react'

import { SetterComponents } from '../../compat/components'
import { GlobalRegistry } from '../../compat/GlobalRegistry'
import { FoldItem } from '../FoldItem'

export interface IValidatorSetterProps {
  value?: any
  onChange?: (value: any) => void
}

/**
 * 蓝本中 ValidatorSetter 的规则数组直接渲染在外层设置表单内，字段地址为
 * `x-validator.0.message`，useLocales 按 `settings.x-validator.*` 注入文案。
 * 拆成独立 inner form 后字段地址变成 `rules.0.message`，这里按叶子字段名
 * 重新映射回 `settings.x-validator.<name>` 文案节点。
 */
const registerValidatorLocales = () => {
  onFieldReact('*', (field: any) => {
    const address = String(field.address?.toString?.() ?? '')
    const leaf = address
      .split('.')
      .filter(segment => !/^\d+$/.test(segment))
      .pop()
    if (!leaf || leaf === 'rules') return
    const base = `settings.x-validator.${leaf}`
    const get = (prop?: string) => GlobalRegistry.getDesignerMessage(prop ? `${base}.${prop}` : base)
    const locale = get()
    const title = get('title') || (typeof locale === 'string' ? locale : undefined)
    const description = get('description')
    const tooltip = get('tooltip')
    const placeholder = get('placeholder')
    const dataSource = get('dataSource')
    if (title && typeof title === 'string') field.title = title
    if (description) field.description = description
    if (tooltip) {
      field.decorator[1] = field.decorator[1] || {}
      field.decorator[1].tooltip = tooltip
    }
    if (placeholder && typeof placeholder === 'string') {
      field.component[1] = field.component[1] || {}
      field.component[1].placeholder = placeholder
    }
    if (!isVoidField(field) && Array.isArray(dataSource) && dataSource.length) {
      // 与 settings 包 useLocales 的 mapEnum 行为对齐：
      // 文案数组（如 ['输入时','聚焦时','失焦时']）按索引覆盖 schema enum
      // 项的 label，保留原始 value；没有现存 enum 时才把字符串归一为 {label,value}。
      const current: any[] = Array.isArray(field.dataSource) ? field.dataSource : []
      if (current.length) {
        field.dataSource = current.map((item: any, index: number) => {
          const localized = dataSource[index] ?? dataSource[item?.value] ?? item?.label
          const label = typeof localized === 'string' ? localized : (localized?.label ?? localized)
          return Object.assign({}, item, { label })
        })
      } else {
        field.dataSource = dataSource.map((item: any) =>
          typeof item === 'string' ? { label: item, value: item } : item
        )
      }
    }
  })
}

/**
 * 蓝本通过 SchemaContext 注入数组 schema 后直接渲染 <ArrayItems />。
 * FormVK 的 SchemaField 以 schema 对象为入口，这里改为内嵌一个受控 Form，
 * 用 schema 驱动 ArrayItems 规则编辑器，变更经 onFormValuesChange 回传外层字段。
 */
const validatorRulesSchema = {
  type: 'array',
  name: 'rules',
  component: 'ArrayItems',
  items: {
    type: 'object',
    decorator: 'ArrayItems.Item',
    decoratorProps: {
      style: {
        alignItems: 'center',
        borderRadius: 3,
        paddingTop: 6,
        paddingBottom: 6,
      },
    },
    properties: {
      sortable: {
        type: 'void',
        component: 'ArrayItems.SortHandle',
        componentProps: { style: { marginRight: 10 } },
      },
      drawer: {
        type: 'void',
        component: 'DrawerSetter',
        properties: {
          triggerType: {
            type: 'string',
            enum: ['onInput', 'onFocus', 'onBlur'],
            decorator: 'FormItem',
            component: 'Select',
          },
          validator: {
            type: 'string',
            decorator: 'FormItem',
            component: 'ValueInput',
            componentProps: {
              include: ['EXPRESSION'],
            },
          },
          message: {
            type: 'string',
            decorator: 'FormItem',
            component: 'Input.TextArea',
          },
          format: {
            type: 'string',
            decorator: 'FormItem',
            component: 'Select',
            componentProps: {
              allowClear: true,
            },
          },
          pattern: {
            type: 'string',
            decorator: 'FormItem',
            component: 'Input',
            componentProps: {
              prefix: '/',
              suffix: '/',
            },
          },
          len: {
            type: 'string',
            decorator: 'FormItem',
            component: 'InputNumber',
          },
          max: {
            type: 'string',
            decorator: 'FormItem',
            component: 'InputNumber',
          },
          min: {
            type: 'string',
            decorator: 'FormItem',
            component: 'InputNumber',
          },
          exclusiveMaximum: {
            type: 'string',
            decorator: 'FormItem',
            component: 'InputNumber',
          },
          exclusiveMinimum: {
            type: 'string',
            decorator: 'FormItem',
            component: 'InputNumber',
          },
          whitespace: {
            type: 'string',
            decorator: 'FormItem',
            component: 'Switch',
          },
          required: {
            type: 'string',
            decorator: 'FormItem',
            component: 'Switch',
          },
        },
      },
      moveDown: {
        type: 'void',
        component: 'ArrayItems.MoveDown',
        componentProps: { style: { marginLeft: 10 } },
      },
      moveUp: {
        type: 'void',
        component: 'ArrayItems.MoveUp',
        componentProps: { style: { marginLeft: 5 } },
      },
      remove: {
        type: 'void',
        component: 'ArrayItems.Remove',
        componentProps: { style: { marginLeft: 5 } },
      },
    },
  },
  properties: {
    addValidatorRules: {
      type: 'void',
      component: 'ArrayItems.Addition',
      componentProps: {
        style: {
          marginBottom: 10,
        },
        // Addition 只渲染 children，不会自动展示 field.title，
        // 这里显式挂上蓝本中的“添加校验规则”文案。
        children: <TextWidget token="settings.x-validator.addValidatorRules" />,
      },
    },
  },
}

export const ValidatorSetter = observer<IValidatorSetterProps>(props => {
  const field = useField<ArrayField>()
  const onChangeRef = useRef(props.onChange)
  onChangeRef.current = props.onChange

  const rules = Array.isArray(props.value) ? props.value : []
  const innerForm = useMemo(
    () =>
      createForm({
        values: { rules },
        effects(formInstance) {
          registerValidatorLocales()
          onFormValuesChange(() => {
            const values = toJS(formInstance.values) as { rules?: any[] }
            onChangeRef.current?.(values.rules)
          })
        },
      }),
    // 仅在 setter 挂载时创建内部表单；节点切换会通过 key 重挂载
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  // 外部值变化（如撤销/重做）且与内部不一致时同步回内部表单
  useEffect(() => {
    const current = (innerForm.values as any).rules
    if (Array.isArray(props.value) && current !== props.value) {
      try {
        if (JSON.stringify(current) !== JSON.stringify(props.value)) {
          ;(innerForm as any).setValues?.({ rules: props.value })
        }
      } catch {
        /* 循环引用等异常时忽略同步 */
      }
    }
  }, [props.value, innerForm])

  return (
    <FoldItem label={field?.title}>
      <FoldItem.Base>
        <Select
          value={Array.isArray(props.value) ? undefined : props.value}
          onChange={props.onChange}
          allowClear
          placeholder={GlobalRegistry.getDesignerMessage('SettingComponents.ValidatorSetter.pleaseSelect')}
          options={GlobalRegistry.getDesignerMessage('SettingComponents.ValidatorSetter.formats')}
        />
      </FoldItem.Base>
      <FoldItem.Extra>
        {/*
          外层 SettingsForm 已经渲染了一个 <form>，这里不能再嵌套 antd <Form>
          （会产生 form 内嵌 form 的非法 DOM）；内部规则编辑器需要独立的 core form
          上下文，使用不产出 DOM 的 FormProvider 即可。
        */}
        <FormProvider form={innerForm as any}>
          {/* FormVK RecursionField 仅通过 name prop 创建根 array 字段 */}
          <SchemaField schema={validatorRulesSchema} name="rules" components={SetterComponents} />
        </FormProvider>
      </FoldItem.Extra>
    </FoldItem>
  )
})
