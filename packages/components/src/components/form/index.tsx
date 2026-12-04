import type { Form as FormType, IFormFeedback, ObjectField } from '@formvk/core'
import { FormProvider, useParentForm } from '@formvk/react'
import type { ElementType, FC, FormEvent, PropsWithChildren, ReactNode } from 'react'

import type { IFormLayoutProps } from '../form-layout'
import { FormLayout } from '../form-layout'
import { Placeholder } from '../preview-text'

export interface ScrollToFirstErrorOptions extends ScrollIntoViewOptions {
  /** 滚动后是否聚焦第一个错误字段的控件 */
  focus?: boolean
}

export interface FormProps extends Omit<IFormLayoutProps, 'component' | 'onSubmit'> {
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
  children,
  ...props
}) => {
  const top = useParentForm()
  const handleScrollToFirstError = (container: HTMLElement) => {
    if (!scrollToFirstError) return
    requestAnimationFrame(() => {
      const errorHelp = container.querySelector<HTMLElement>('[data-formvk-help="error"]:not([aria-hidden="true"])')
      // popover 模式下帮助信息渲染在弹出层，容器内找不到，回退到带错误状态的字段节点
      const errorTarget =
        errorHelp ?? container.querySelector<HTMLElement>('[data-formvk-item][data-formvk-feedback="error"]')
      if (!errorTarget) return
      const { focus, ...options } = typeof scrollToFirstError === 'object' ? scrollToFirstError : {}
      // 默认滚动错误提示的父节点：FormItem 下为控件容器，自定义组件下为组件自身容器
      const scrollTarget = errorHelp ? (errorHelp.parentElement ?? errorHelp) : errorTarget
      scrollTarget.scrollIntoView({ block: 'center', behavior: 'smooth', ...options })
      if (focus) {
        const focusContainer = errorTarget.closest<HTMLElement>('[data-formvk-item]') ?? errorTarget
        focusContainer?.querySelector<HTMLElement>('input, textarea, select, [tabindex]')?.focus()
      }
    })
  }
  const handleSubmit = (innerForm: FormType | ObjectField) => (e: FormEvent<HTMLElement>) => {
    e?.stopPropagation?.()
    e?.preventDefault?.()
    // React 事件在回调结束后会清空 currentTarget，先同步保存根节点供滚动定位使用
    const formElement = e.currentTarget
    innerForm.submit(onAutoSubmit).catch(feedbacks => {
      onAutoSubmitFailed?.(feedbacks)
      handleScrollToFirstError(formElement)
    })
  }
  const renderContent = (innerForm: FormType | ObjectField) => (
    <Placeholder value={previewTextPlaceholder}>
      <FormLayout {...props} component={component} onSubmit={handleSubmit(innerForm)}>
        {children}
      </FormLayout>
    </Placeholder>
  )
  if (form) return <FormProvider form={form}>{renderContent(form)}</FormProvider>
  if (!top) throw new Error('must pass form instance by createForm')
  return renderContent(top)
}
