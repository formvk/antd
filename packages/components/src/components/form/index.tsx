import type { Form as FormType, IFormFeedback, ObjectField } from '@formvk/core'
import { FormProvider, useParentForm } from '@formvk/react'
import { createElement, useRef } from 'react'
import type { ElementType, FC, FormEvent, PropsWithChildren, ReactNode } from 'react'

import { usePrefixCls } from '../../shared'
import type { IFormLayoutProps } from '../form-layout'
import { FormLayout } from '../form-layout'
import { Placeholder } from '../preview-text'

export interface ScrollToFirstErrorOptions extends ScrollIntoViewOptions {
  /** 滚动后是否聚焦第一个错误字段的控件 */
  focus?: boolean
}

export interface FormProps extends IFormLayoutProps {
  form?: FormType
  component?: ElementType
  onAutoSubmit?: (values: any) => any
  onAutoSubmitFailed?: (feedbacks: IFormFeedback[]) => void
  /** 提交校验失败时滚动到第一个错误字段，可传入 scrollIntoView 配置 */
  scrollToFirstError?: boolean | ScrollToFirstErrorOptions
  previewTextPlaceholder?: ReactNode
}

export const Form: FC<PropsWithChildren<FormProps>> = ({
  form,
  component = 'form',
  onAutoSubmit,
  onAutoSubmitFailed,
  scrollToFirstError,
  previewTextPlaceholder,
  ...props
}) => {
  const top = useParentForm()
  const formRef = useRef<HTMLElement>(null)
  const itemPrefixCls = usePrefixCls('formvk-item', props)
  const handleScrollToFirstError = () => {
    if (!scrollToFirstError) return
    requestAnimationFrame(() => {
      const errorHelp = formRef.current?.querySelector<HTMLElement>(
        `.${itemPrefixCls}-error-help:not([aria-hidden="true"])`
      )
      if (!errorHelp) return
      const { focus, ...options } = typeof scrollToFirstError === 'object' ? scrollToFirstError : {}
      errorHelp.scrollIntoView({ block: 'center', behavior: 'smooth', ...options })
      if (focus) {
        errorHelp
          .closest<HTMLElement>(`.${itemPrefixCls}`)
          ?.querySelector<HTMLElement>('input, textarea, select, [tabindex]')
          ?.focus()
      }
    })
  }
  const renderContent = (innerForm: FormType | ObjectField) => (
    <Placeholder value={previewTextPlaceholder}>
      <FormLayout {...props}>
        {createElement(
          component as string,
          {
            ref: formRef,
            onSubmit(e: FormEvent) {
              e?.stopPropagation?.()
              e?.preventDefault?.()
              innerForm.submit(onAutoSubmit).catch(feedbacks => {
                onAutoSubmitFailed?.(feedbacks)
                handleScrollToFirstError()
              })
            },
          },
          props.children
        )}
      </FormLayout>
    </Placeholder>
  )
  if (form) return <FormProvider form={form}>{renderContent(form)}</FormProvider>
  if (!top) throw new Error('must pass form instance by createForm')
  return renderContent(top)
}
