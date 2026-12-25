import type { IFormDesignerPayload } from '../../containers/designer/transforms'
import { f } from '../components'

export interface FormPreset {
  key: string
  label: string
  /** 可直接喂给 @formvk/antd SchemaForm 的 { form, schema }。 */
  payload: IFormDesignerPayload
  initialValues: Record<string, unknown>
}

const businessDemoPreset: FormPreset = {
  key: 'business-demo',
  label: '业务表单范例',
  payload: {
    form: { layout: 'vertical', colon: false },
    schema: f.Object({
      title: f.BusinessTextField({
        name: 'title',
        title: '业务标题',
        required: true,
        componentProps: { maxLength: 40, placeholder: '请输入业务标题' },
      }),
      remark: f.Input({
        name: 'remark',
        title: '备注',
        componentProps: { placeholder: '标准 Input 对照' },
      }),
    })(),
  },
  initialValues: { title: '', remark: '' },
}

/**
 * 表单预设范例：返回一个含业务字段 BusinessTextField 与标准 Input 对照的最小表单。
 * 业务侧可在此请求后端 / 读取全局模型后返回更复杂的 preset。
 */
export function useFormPreset(): FormPreset {
  return businessDemoPreset
}
