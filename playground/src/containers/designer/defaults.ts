import type { ITreeNode } from '@formvk/designable-core'

import { f } from '../../forms'
import { transformToTreeNode } from './transforms'
import type { IFormDesignerPayload } from './transforms'

/** 首次打开设计器时的示例表单。 */
export const starterPayload: IFormDesignerPayload = {
  form: {
    layout: 'vertical',
    size: 'default',
    colon: true,
  },
  schema: f.Object({
    name: f.Input({
      name: 'name',
      title: '姓名',
      required: true,
      componentProps: { placeholder: '请输入姓名' },
    }),
    email: f.Input({
      name: 'email',
      title: '邮箱',
      componentProps: { placeholder: '请输入邮箱' },
    }),
    department: f.Select({
      name: 'department',
      title: '部门',
      enum: [
        { label: '研发', value: 'rd' },
        { label: '设计', value: 'design' },
        { label: '产品', value: 'product' },
      ],
      componentProps: { placeholder: '请选择部门', allowClear: true },
    }),
    remark: f.TextArea({
      name: 'remark',
      title: '备注',
      componentProps: { rows: 3, placeholder: '补充说明' },
    }),
  })(),
}

export const createStarterTree = (): ITreeNode => transformToTreeNode(starterPayload)
