import type { Form, VoidField } from '@formvk/core'
import { connect, RecursionField, useField, useFieldSchema } from '@formvk/react'
import { action, observable, shallow } from '@formvk/reactive'
import { observer } from '@formvk/reactive-react'
import type { Schema, SchemaKey } from '@formvk/schema'
import { Steps, theme } from 'antd'
import type { StepsProps } from 'antd/es/steps'
import cls from 'classnames'
import { useEffect, useMemo, useState } from 'react'

import { usePrefixCls } from '../../hooks'
import { isComponentOf } from '../../shared'

export interface IFormStep {
  connect: (steps: SchemaStep[], field: VoidField) => void
  current: number
  allowNext: boolean
  allowBack: boolean
  setCurrent(key: number): void
  submit: Form['submit']
  next(): void
  back(): void
}

export interface IFormStepProps extends StepsProps {
  formStep?: IFormStep
}

type SchemaStep = {
  name: SchemaKey
  props: any
  schema: Schema
}

const parseSteps = (schema: Schema) => {
  const steps: SchemaStep[] = []
  schema.mapProperties((stepSchema, name) => {
    if (isComponentOf(stepSchema.component, 'StepPane')) {
      steps.push({
        name,
        props: stepSchema.get('componentProps') || {},
        schema: stepSchema,
      })
    }
  })
  return steps
}

export const createFormStep = (defaultCurrent = 0): IFormStep => {
  // shallow：顶层 env 字段可响应，steps 元素及 Form/VoidField/Schema 等类实例保持原始引用
  const env = shallow({
    form: null as Form | null,
    field: null as VoidField | null,
    steps: [] as SchemaStep[],
  })

  const setDisplay = action.bound((target: number) => {
    if (target < 0 || target >= env.steps.length) return
    const currentStep = env.steps[target]
    env.steps.forEach(({ name }) => {
      env.form?.query(`${env.field?.address}.${name}`).take(field => {
        if (name === currentStep.name) {
          field.setDisplay('visible')
        } else {
          field.setDisplay('hidden')
        }
      })
    })
  })

  const next = action.bound(() => {
    if (formStep.allowNext) {
      formStep.setCurrent(formStep.current + 1)
    }
  })

  const back = action.bound(() => {
    if (formStep.allowBack) {
      formStep.setCurrent(formStep.current - 1)
    }
  })

  // formvk reactive 无 model/markRaw：observable 承载 current 与方法，getter 自动获得响应式
  const formStep: IFormStep = observable({
    connect(steps, field) {
      env.steps = steps
      env.form = field?.form ?? null
      env.field = field ?? null
    },
    current: defaultCurrent,
    setCurrent(key: number) {
      if (key < 0 || key >= env.steps.length) return
      setDisplay(key)
      formStep.current = key
    },
    get allowNext() {
      return formStep.current < env.steps.length - 1
    },
    get allowBack() {
      return formStep.current > 0
    },
    async next() {
      try {
        await env.form?.validate()
        if (env.form?.valid) {
          next()
        }
      } catch {
        // 校验失败时停留当前步，无需处理
      }
    },
    back() {
      back()
    },
    submit(onSubmit) {
      return env.form?.submit?.(onSubmit) as Promise<any>
    },
  })
  return formStep
}

export const FormStep = connect(
  observer((props: IFormStepProps) => {
    const { formStep, className, ...restProps } = props
    const field = useField<VoidField>()
    const prefixCls = usePrefixCls('formvk-step', restProps)
    const schema = useFieldSchema()
    const steps = useMemo(() => (schema ? parseSteps(schema) : []), [schema])
    // 与 FormTab / FormCollapse 保持一致：未传入实例时使用内部兜底实例，保证 Steps 可切换
    const [fallbackStep] = useState<IFormStep>(() => createFormStep())
    const mergedFormStep = formStep ?? fallbackStep
    const { token } = theme.useToken()
    // connect 会写入响应式 env，必须放在渲染之后执行，否则会在渲染期触发订阅更新导致死循环
    useEffect(() => {
      if (field) mergedFormStep.connect?.(steps, field)
    }, [mergedFormStep, steps, field])
    if (!field || !schema) return null
    const current = props.current ?? mergedFormStep.current ?? 0
    return (
      <div className={cls(prefixCls, className)}>
        <Steps
          {...restProps}
          style={{ marginBottom: token.marginSM, ...props.style }}
          current={current}
          onChange={key => {
            restProps.onChange?.(key)
            mergedFormStep.setCurrent(key)
          }}
          items={steps.map(({ props: stepProps, schema: stepSchema }, key) => {
            // antd v6 以 content 取代 description：content > description > schema.description
            const { description, ...restStepProps } = stepProps
            return {
              key,
              title: stepSchema.get('title'),
              ...restStepProps,
              content: restStepProps.content ?? description ?? stepSchema.get('description'),
            }
          })}
        />
        {steps.map(({ name, schema: stepSchema }, index) => {
          if (index !== current) return
          return <RecursionField key={name} name={name} schema={stepSchema} />
        })}
      </div>
    )
  })
)
