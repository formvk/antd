import type { PopupModel } from '@formvk/models'
import { PopupProvider } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import { Button, Popover, Space } from 'antd'
import type { ButtonProps, PopoverProps } from 'antd'
import type { CSSProperties, ReactNode } from 'react'

import { useConfig } from '../../../hooks'
import { SchemaForm } from '../../form'
import type { SchemaFormProps } from '../../form'
import { splitFormProps } from '../form-props'
import type { PopupTriggerEvent } from './ModalForm'

/** PopoverForm 语义化类名，root / container / arrow / title / content 透传给 antd Popover */
export interface IPopoverFormSemanticClassNames {
  root?: string
  container?: string
  arrow?: string
  title?: string
  content?: string
  /** 操作区 */
  footer?: string
}

/** PopoverForm 语义化样式，root / container / arrow / title / content 透传给 antd Popover */
export interface IPopoverFormSemanticStyles {
  root?: CSSProperties
  container?: CSSProperties
  arrow?: CSSProperties
  title?: CSSProperties
  content?: CSSProperties
  /** 操作区 */
  footer?: CSSProperties
}

export interface PopoverFormProps
  extends
    Omit<PopoverProps, 'open' | 'onOpenChange' | 'content' | 'classNames' | 'styles'>,
    Omit<SchemaFormProps, 'form' | 'onAutoSubmit' | 'onAutoSubmitFailed' | 'classNames' | 'styles' | 'children'> {
  /** 弹窗表单模型，内部复用模型创建的 form 实例 */
  popup: PopupModel
  onOk?: (e?: PopupTriggerEvent) => boolean | void | Promise<boolean | void>
  onCancel?: (e?: PopupTriggerEvent) => boolean | void | Promise<boolean | void>
  /** 确定按钮文案，默认取 antd 全球化配置中的 Modal 文案 */
  okText?: ReactNode
  /** 取消按钮文案，默认取 antd 全球化配置中的 Modal 文案 */
  cancelText?: ReactNode
  /** 自定义操作区，传 null 隐藏默认操作区 */
  footer?: ReactNode
  /** 确定按钮属性，透传给默认操作区的确定按钮 */
  okButtonProps?: ButtonProps
  /** 取消按钮属性，透传给默认操作区的取消按钮 */
  cancelButtonProps?: ButtonProps
  /** 提交失败回调，校验失败不会触发；未传时异常会继续抛出 */
  onSubmitFailed?: (error: unknown) => void
  /** 语义化类名 */
  classNames?: IPopoverFormSemanticClassNames
  /** 语义化样式 */
  styles?: IPopoverFormSemanticStyles
  /** 触发弹层的锚点元素 */
  children: ReactNode
}

export const PopoverForm = observer((props: PopoverFormProps) => {
  const {
    popup,
    onOk,
    onCancel,
    schema,
    scope,
    components,
    children,
    okText,
    cancelText,
    footer,
    okButtonProps,
    cancelButtonProps,
    onSubmitFailed,
    classNames,
    styles,
    ...rest
  } = props
  const { locale } = useConfig()
  const { formProps, popupProps } = splitFormProps(rest)

  const { footer: footerClassName, ...popoverClassNames } = classNames ?? {}
  const { footer: footerStyle, ...popoverStyles } = styles ?? {}

  const handleOk = async (e?: PopupTriggerEvent) => {
    if ((await onOk?.(e)) === false) return
    try {
      await popup.onSubmit()
    } catch (error) {
      // 校验失败（feedbacks 数组）时保持弹层开启，服务端异常交给 onSubmitFailed
      if (Array.isArray(error)) return
      if (onSubmitFailed) onSubmitFailed(error)
      else throw error
    }
  }

  const handleCancel = async (e?: PopupTriggerEvent) => {
    if ((await onCancel?.(e)) === false) return
    popup.close()
  }

  const defaultFooter = (
    <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
      <Button
        {...cancelButtonProps}
        onClick={e => {
          cancelButtonProps?.onClick?.(e)
          void handleCancel(e)
        }}
      >
        {cancelText ?? locale?.Modal?.cancelText ?? 'Cancel'}
      </Button>
      <Button
        type="primary"
        {...okButtonProps}
        loading={okButtonProps?.loading ?? popup.form.submitting}
        onClick={e => {
          okButtonProps?.onClick?.(e)
          void handleOk(e)
        }}
      >
        {okText ?? locale?.Modal?.okText ?? 'OK'}
      </Button>
    </Space>
  )

  return (
    <Popover
      {...popupProps}
      classNames={popoverClassNames}
      styles={popoverStyles}
      open={popup.visible}
      content={
        <PopupProvider value={popup}>
          <div style={{ display: 'grid', gap: 8 }}>
            <SchemaForm {...formProps} form={popup.form} schema={schema} scope={scope} components={components} />
            {footer === null ? null : (
              <div className={footerClassName} style={footerStyle}>
                {footer ?? defaultFooter}
              </div>
            )}
          </div>
        </PopupProvider>
      }
      onOpenChange={visible => {
        if (visible) {
          popup.open()
        } else {
          void handleCancel()
        }
      }}
    >
      {children}
    </Popover>
  )
})
