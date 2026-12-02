import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

const treeData = [
  {
    title: '研发部',
    value: 'dev',
    children: [
      { title: '前端组', value: 'fe' },
      { title: '后端组', value: 'be' },
    ],
  },
  {
    title: '设计部',
    value: 'design',
    children: [{ title: '交互组', value: 'ux' }],
  },
]

interface FormValues {
  basic?: string
  multiple?: string[]
  checkable?: string[]
  search?: string
}

const schema = createSchema<FormValues>({
  basic: f.TreeSelect({ title: '树选择', enum: treeData, componentProps: { treeDefaultExpandAll: true } }),
  multiple: f.TreeSelect({
    title: '多选',
    enum: treeData,
    componentProps: { multiple: true, maxTagCount: 1, treeDefaultExpandAll: true },
  }),
  checkable: f.TreeSelect({
    title: '可勾选',
    enum: treeData,
    componentProps: { treeCheckable: true, showCheckedStrategy: 'SHOW_ALL' },
  }),
  search: f.TreeSelect({
    title: '可搜索',
    enum: treeData,
    componentProps: { showSearch: true, treeNodeFilterProp: 'title' },
  }),
})

const createInitialValues = () => ({
  basic: 'fe',
  multiple: ['fe', 'ux'],
  checkable: ['dev'],
  search: 'be',
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>({ values: createInitialValues() }))
  const [readPrettyForm] = useState(() =>
    createForm<FormValues>({ pattern: 'readPretty', values: createInitialValues() })
  )

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <SchemaForm schema={schema} form={form} layout="vertical" />
      <div>
        <div style={{ marginBottom: 12, fontWeight: 600 }}>阅读态（readPretty）</div>
        <SchemaForm schema={schema} form={readPrettyForm} layout="vertical" previewTextPlaceholder="—" />
      </div>
    </div>
  )
}

export default Demo
