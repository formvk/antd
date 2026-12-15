import type { FormProps } from '../../components/form'
import type { IFormLayoutProps } from '../../components/form-layout'

/**
 * 弹窗容器里属于表单布局的 props。
 *
 * 弹窗容器同时继承 antd 弹层 props 与表单 props，两者存在同名项（如 size、prefixCls），
 * 这里统一把表单布局相关的键挑出来透传给 SchemaForm，剩余键透传给弹层。
 */
const FORM_PROP_KEYS = [
  'layout',
  'labelWidth',
  'wrapperWidth',
  'labelWrap',
  'wrapperWrap',
  'colon',
  'size',
  'inset',
  'bordered',
  'tooltipLayout',
  'tooltipIcon',
  'feedbackLayout',
  'requiredMark',
  'variant',
  'labelAlign',
  'wrapperAlign',
  'labelCol',
  'wrapperCol',
  'direction',
  'breakpoints',
  'spaceGap',
  'gridColumnGap',
  'gridRowGap',
  'shallow',
  'scrollToFirstError',
  'previewTextPlaceholder',
] as const satisfies readonly (keyof IFormLayoutProps | keyof FormProps)[]

export type PopupFormLayoutProps = Pick<
  IFormLayoutProps,
  Extract<(typeof FORM_PROP_KEYS)[number], keyof IFormLayoutProps>
> &
  Pick<FormProps, Extract<(typeof FORM_PROP_KEYS)[number], keyof FormProps>>

/** 把弹窗容器的 props 拆成表单布局 props 与弹层 props，避免表单配置落到弹层 DOM 上 */
export function splitFormProps<T extends Record<string, unknown>>(props: T) {
  const formProps: Record<string, unknown> = {}
  const popupProps: Record<string, unknown> = { ...props }
  FORM_PROP_KEYS.forEach(key => {
    if (key in popupProps) {
      formProps[key] = popupProps[key]
      delete popupProps[key]
    }
  })
  return {
    formProps: formProps as PopupFormLayoutProps,
    popupProps: popupProps as Omit<T, keyof PopupFormLayoutProps>,
  }
}
