import { Form } from '@formvk/antd'
import { createForm, isVoidField } from '@formvk/core'
import { usePrefix, TextWidget } from '@formvk/designable-react'
import { requestIdle } from '@formvk/designable-shared'
import { clone, uid } from '@formvk/shared'
import { Modal, Button, Tag, Tooltip } from 'antd'
import cls from 'classnames'
import React, { useEffect, useMemo, useState } from 'react'

import { SetterComponents, SetterSchemaField } from '../../compat/components'
import { GlobalRegistry } from '../../compat/GlobalRegistry'
import { MonacoInput } from '../MonacoInput'
import { initDeclaration } from './declarations'
import { FieldPropertySetter } from './FieldPropertySetter'
import { FulfillRunHelper } from './helpers'
import { PathSelector } from './PathSelector'
import { useReactionsSetterStyles } from './styles'
import type { IReaction } from './types'

export interface IReactionsSetterProps {
  value?: IReaction
  onChange?: (value: IReaction) => void
}

const TypeView = ({ value }: { value?: any }) => {
  const text = String(value)
  if (text.length <= 26) return <Tag>{text}</Tag>
  return (
    <Tag>
      <Tooltip
        title={
          <div style={{ fontSize: 12 }}>
            <code>
              <pre style={{ whiteSpace: 'pre-wrap', padding: 0, margin: 0 }}>{text}</pre>
            </code>
          </div>
        }
      >
        {text.substring(0, 24)}...
      </Tooltip>
    </Tag>
  )
}

const FieldStateProperties = [
  'value',
  'initialValue',
  'inputValue',
  'inputValues',
  'modified',
  'initialized',
  'title',
  'description',
  'mounted',
  'unmounted',
  'active',
  'visited',
  'loading',
  'errors',
  'warnings',
  'successes',
  'feedbacks',
  'valid',
  'invalid',
  'pattern',
  'display',
  'disabled',
  'readOnly',
  'readPretty',
  'visible',
  'hidden',
  'editable',
  'validateStatus',
  'validating',
]

const FieldStateValueTypes: Record<string, string> = {
  modified: 'boolean',
  initialized: 'boolean',
  title: 'string',
  description: 'string',
  mounted: 'boolean',
  unmounted: 'boolean',
  active: 'boolean',
  visited: 'boolean',
  loading: 'boolean',
  errors: 'string[]',
  warnings: 'string[]',
  successes: 'string[]',
  feedbacks: `Array<
  triggerType?: 'onInput' | 'onFocus' | 'onBlur'
  type?: 'error' | 'success' | 'warning'
  code?:
    | 'ValidateError'
    | 'ValidateSuccess'
    | 'ValidateWarning'
    | 'EffectError'
    | 'EffectSuccess'
    | 'EffectWarning'
  messages?: string[]
>
`,
  valid: 'boolean',
  invalid: 'boolean',
  pattern: "'editable' | 'disabled' | 'readOnly' | 'readPretty'",
  display: "'visible' | 'hidden' | 'none'",
  disabled: 'boolean',
  readOnly: 'boolean',
  readPretty: 'boolean',
  visible: 'boolean',
  hidden: 'boolean',
  editable: 'boolean',
  validateStatus: "'error' | 'warning' | 'success' | 'validating'",
  validating: 'boolean',
}

const msg = (token: string) => GlobalRegistry.getDesignerMessage(token)

export const ReactionsSetter: React.FC<IReactionsSetterProps> = props => {
  const [modalOpen, setModalOpen] = useState(false)
  const [innerVisible, setInnerVisible] = useState(false)
  const prefix = usePrefix('reactions-setter')
  const { styles } = useReactionsSetterStyles()
  const form = useMemo(() => {
    return createForm({
      values: clone(props.value),
    })
  }, [props.value])
  const formCollapse = useMemo(() => (SetterComponents.FormCollapse as any).createFormCollapse(['deps', 'state']), [])
  const openModal = () => setModalOpen(true)
  const closeModal = () => {
    setModalOpen(false)
    setInnerVisible(false)
  }
  useEffect(() => {
    if (!modalOpen) return
    requestIdle(
      () => {
        initDeclaration().then(() => {
          setInnerVisible(true)
        })
      },
      {
        timeout: 400,
      }
    )
  }, [modalOpen])

  const schema = useMemo(
    () =>
      ({
        type: 'void',
        component: 'FormCollapse',
        componentProps: {
          formCollapse,
          defaultActiveKey: ['deps', 'state'],
          style: { marginBottom: 10 },
        },
        properties: {
          depsPanel: {
            type: 'void',
            component: 'FormCollapse.CollapsePanel',
            componentProps: {
              key: 'deps',
              header: msg('SettingComponents.ReactionsSetter.relationsFields'),
            },
            properties: {
              dependencies: {
                type: 'array',
                name: 'dependencies',
                default: [{}],
                component: 'ArrayTable',
                items: {
                  type: 'object',
                  properties: {
                    sourceColumn: {
                      type: 'void',
                      component: 'ArrayTable.Column',
                      componentProps: {
                        title: msg('SettingComponents.ReactionsSetter.sourceField'),
                        width: 240,
                      },
                      properties: {
                        source: {
                          type: 'string',
                          name: 'source',
                          decorator: 'FormItem',
                          component: 'PathSelector',
                          componentProps: {
                            placeholder: msg('SettingComponents.ReactionsSetter.pleaseSelect'),
                          },
                        },
                      },
                    },
                    propertyColumn: {
                      type: 'void',
                      component: 'ArrayTable.Column',
                      componentProps: {
                        title: msg('SettingComponents.ReactionsSetter.sourceProperty'),
                        width: 200,
                      },
                      properties: {
                        property: {
                          type: 'string',
                          name: 'property',
                          default: 'value',
                          decorator: 'FormItem',
                          component: 'Select',
                          componentProps: { showSearch: true },
                          enum: FieldStateProperties,
                        },
                      },
                    },
                    nameColumn: {
                      type: 'void',
                      component: 'ArrayTable.Column',
                      componentProps: {
                        title: msg('SettingComponents.ReactionsSetter.variableName'),
                        width: 200,
                      },
                      properties: {
                        name: {
                          type: 'string',
                          name: 'name',
                          decorator: 'FormItem',
                          validator: {
                            pattern: /^[$_a-zA-Z]+[$_a-zA-Z0-9]*$/,
                            message: msg('SettingComponents.ReactionsSetter.variableNameValidateMessage'),
                          },
                          component: 'Input',
                          componentProps: {
                            addonBefore: '$deps.',
                            placeholder: msg('SettingComponents.ReactionsSetter.pleaseInput'),
                          },
                          reactions: (field: any) => {
                            if (isVoidField(field)) return
                            field.query('.source').take((source: any) => {
                              if (isVoidField(source)) return
                              if (source.value && !field.value && !field.modified) {
                                field.value = source.inputValues[1]?.props?.name || `v_${uid()}`
                              }
                            })
                          },
                        },
                      },
                    },
                    typeColumn: {
                      type: 'void',
                      component: 'ArrayTable.Column',
                      componentProps: {
                        title: msg('SettingComponents.ReactionsSetter.variableType'),
                        ellipsis: {
                          showTitle: false,
                        },
                        width: 200,
                        align: 'center',
                      },
                      properties: {
                        type: {
                          type: 'string',
                          name: 'type',
                          default: 'any',
                          decorator: 'FormItem',
                          component: 'TypeView',
                          reactions: (field: any) => {
                            if (isVoidField(field)) return
                            const property = field.query('.property').get('inputValues')
                            if (!property) return
                            property[0] = property[0] || 'value'
                            field.query('.source').take((source: any) => {
                              if (isVoidField(source)) return
                              if (source.value) {
                                if (
                                  property[0] === 'value' ||
                                  property[0] === 'initialValue' ||
                                  property[0] === 'inputValue'
                                ) {
                                  field.value = source.inputValues[1]?.props?.type || 'any'
                                } else if (property[0] === 'inputValues') {
                                  field.value = `any[]`
                                } else if (property[0]) {
                                  field.value = FieldStateValueTypes[property[0]]
                                } else {
                                  field.value = 'any'
                                }
                              }
                            })
                          },
                        },
                      },
                    },
                    operationsColumn: {
                      type: 'void',
                      component: 'ArrayTable.Column',
                      componentProps: {
                        title: msg('SettingComponents.ReactionsSetter.operations'),
                        align: 'center',
                        width: 80,
                      },
                      properties: {
                        remove: {
                          type: 'void',
                          component: 'ArrayTable.Remove',
                        },
                      },
                    },
                  },
                },
                properties: {
                  addRelationField: {
                    type: 'void',
                    title: msg('SettingComponents.ReactionsSetter.addRelationField'),
                    component: 'ArrayTable.Addition',
                    componentProps: { style: { marginTop: 8 } },
                  },
                },
              },
            },
          },
          statePanel: {
            type: 'void',
            component: 'FormCollapse.CollapsePanel',
            componentProps: {
              header: msg('SettingComponents.ReactionsSetter.propertyReactions'),
              key: 'state',
              className: 'reaction-state',
            },
            properties: {
              fulfillState: {
                type: 'void',
                name: 'fulfill.state',
                component: 'FieldPropertySetter',
              },
            },
          },
          runPanel: {
            type: 'void',
            component: 'FormCollapse.CollapsePanel',
            componentProps: {
              key: 'run',
              header: msg('SettingComponents.ReactionsSetter.actionReactions'),
              className: 'reaction-runner',
            },
            properties: {
              fulfillRun: {
                type: 'string',
                name: 'fulfill.run',
                component: 'MonacoInput',
                componentProps: {
                  width: '100%',
                  height: 400,
                  language: 'typescript',
                  helpCode: FulfillRunHelper,
                  options: {
                    minimap: {
                      enabled: false,
                    },
                  },
                },
                reactions: (field: any) => {
                  const deps = field.query('dependencies').value()
                  if (Array.isArray(deps)) {
                    field.componentProps.extraLib = `
                    declare var $deps : {
                      ${deps
                        .map(({ name, type }: any) => {
                          if (!name) return ''
                          return `${name}?:${type || 'any'},`
                        })
                        .join('')}
                    }
                    `
                  }
                },
              },
            },
          },
        },
      }) as any,
    [formCollapse]
  )

  return (
    <>
      <Button block onClick={openModal}>
        <TextWidget token="SettingComponents.ReactionsSetter.configureReactions" />
      </Button>
      <Modal
        title={GlobalRegistry.getDesignerMessage('SettingComponents.ReactionsSetter.configureReactions')}
        width="70%"
        centered
        styles={{ body: { padding: 10 } }}
        transitionName=""
        maskTransitionName=""
        open={modalOpen}
        onCancel={closeModal}
        destroyOnHidden
        onOk={() => {
          form
            .submit()
            .then((values: any) => {
              props.onChange?.(values)
              closeModal()
            })
            .catch(() => {
              /* 校验未通过时保持弹窗 */
            })
        }}
      >
        <div className={cls(prefix, styles.root)}>
          {innerVisible && (
            <Form form={form as any}>
              <SetterSchemaField
                schema={schema}
                components={{
                  TypeView,
                  PathSelector,
                  FieldPropertySetter,
                  MonacoInput,
                }}
              />
            </Form>
          )}
        </div>
      </Modal>
    </>
  )
}
