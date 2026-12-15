import type { PopupModel } from '@formvk/models'
import { PopupProvider } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import { Button, Drawer, Space } from 'antd'
import type { ButtonProps, DrawerProps } from 'antd'
import type { ReactNode } from 'react'

import { useConfig } from '../../../hooks'
import { SchemaForm } from '../../form'
import type { SchemaFormProps } from '../../form'
import { splitFormProps } from '../form-props'
import type { PopupTriggerEvent } from './ModalForm'

export interface DrawerFormProps
  extends
    Omit<DrawerProps, 'open' | 'onClose' | 'footer' | 'size'>,
    Omit<SchemaFormProps, 'form' | 'onAutoSubmit' | 'onAutoSubmitFailed' | 'classNames' | 'styles'> {
  /** 弹窗表单模型，内部复用模型创建的 form 实例 */
  popup: PopupModel
  onOk?: (e: PopupTriggerEvent) => boolean | void | Promise<boolean | void>
  onCancel?: (e: PopupTriggerEvent) => boolean | void | Promise<boolean | void>
  /** 提交失败回调，校验失败不会触发；未传时异常会继续抛出 */
  onSubmitFailed?: (error: unknown) => void
  /** 确定按钮文案，默认取 antd 全球化配置中的 Modal 文案 */
  okText?: ReactNode
  /** 取消按钮文案，默认取 antd 全球化配置中的 Modal 文案 */
  cancelText?: ReactNode
  /** 确定按钮属性，透传给确定按钮 */
  okButtonProps?: ButtonProps
  /** 取消按钮属性，透传给取消按钮 */
  cancelButtonProps?: ButtonProps
}

export const DrawerForm = observer((props: DrawerFormProps) => {
  const {
    popup,
    onOk,
    onCancel,
    onSubmitFailed,
    schema,
    scope,
    components,
    children,
    okText,
    cancelText,
    okButtonProps,
    cancelButtonProps,
    width = 600,
    ...rest
  } = props
  const { locale } = useConfig()
  const { formProps, popupProps } = splitFormProps(rest)

  const handleOk = async (e: PopupTriggerEvent) => {
    if ((await onOk?.(e)) === false) return
    try {
      await popup.onSubmit()
    } catch (error) {
      // 校验失败（feedbacks 数组）时保持弹窗开启，服务端异常交给 onSubmitFailed
      if (Array.isArray(error)) return
      if (onSubmitFailed) onSubmitFailed(error)
      else throw error
    }
  }

  const handleCancel = async (e: PopupTriggerEvent) => {
    if ((await onCancel?.(e)) === false) return
    popup.close()
  }

  return (
    <Drawer
      width={width}
      {...popupProps}
      open={popup.visible}
      onClose={handleCancel}
      footer={
        <Space>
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
      }
    >
      <PopupProvider value={popup}>
        <SchemaForm {...formProps} form={popup.form} schema={schema} scope={scope} components={components}>
          {children}
        </SchemaForm>
      </PopupProvider>
    </Drawer>
  )
})
