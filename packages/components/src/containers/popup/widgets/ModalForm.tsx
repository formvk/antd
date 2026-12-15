import type { PopupModel } from '@formvk/models'
import { PopupProvider } from '@formvk/react'
import { observer } from '@formvk/reactive-react'
import { Modal } from 'antd'
import type { ModalProps } from 'antd'
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent } from 'react'

import { SchemaForm } from '../../form'
import type { SchemaFormProps } from '../../form'
import { splitFormProps } from '../form-props'

/** 弹窗确认/取消回调的事件联合类型，同时覆盖鼠标与键盘触发 */
export type PopupTriggerEvent = KeyboardEvent | ReactKeyboardEvent<any> | ReactMouseEvent<any>

export interface ModalFormProps
  extends
    Omit<ModalProps, 'open' | 'onOk' | 'onCancel' | 'confirmLoading'>,
    Omit<SchemaFormProps, 'form' | 'onAutoSubmit' | 'onAutoSubmitFailed' | 'classNames' | 'styles'> {
  /** 弹窗表单模型，内部复用模型创建的 form 实例 */
  popup: PopupModel
  onOk?: (e: PopupTriggerEvent) => boolean | void | Promise<boolean | void>
  onCancel?: (e: PopupTriggerEvent) => boolean | void | Promise<boolean | void>
  /** 提交失败回调，校验失败不会触发；未传时异常会继续抛出 */
  onSubmitFailed?: (error: unknown) => void
}

export const ModalForm = observer((props: ModalFormProps) => {
  const { popup, onOk, onCancel, onSubmitFailed, schema, scope, components, children, ...rest } = props
  const { formProps, popupProps } = splitFormProps(rest)

  return (
    <Modal
      {...popupProps}
      open={popup.visible}
      confirmLoading={popup.form.submitting}
      onOk={async e => {
        if ((await onOk?.(e)) === false) return
        try {
          await popup.onSubmit()
        } catch (error) {
          // 校验失败（feedbacks 数组）时保持弹窗开启，服务端异常交给 onSubmitFailed
          if (Array.isArray(error)) return
          if (onSubmitFailed) onSubmitFailed(error)
          else throw error
        }
      }}
      onCancel={async e => {
        if ((await onCancel?.(e)) === false) return
        popup.close()
      }}
    >
      <PopupProvider value={popup}>
        <SchemaForm {...formProps} form={popup.form} schema={schema} scope={scope} components={components}>
          {children}
        </SchemaForm>
      </PopupProvider>
    </Modal>
  )
})
