import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useMemo, useState } from 'react'

import { f } from '@/form-components'

interface UserValues {
  name?: string
}

interface FormValues {
  lastAction?: string
  users?: UserValues[]
  archived?: UserValues[]
}

// 回调需要的 record 方法通过 scope 注入，schema 保持静态
const schema = createSchema<FormValues>({
  lastAction: f.Input({
    title: '最近一次操作',
    componentProps: { disabled: true, placeholder: '操作下方数组后显示回调参数' },
  }),
  users: f.ArrayItems(
    f.Object({
      index: f.Index(),
      name: f.Input({ title: '姓名', required: true }),
      sort: f.SortHandle(),
      copy: f.Copy({ content: '复制' }),
      remove: f.Remove({ content: '删除' }),
      up: f.MoveUp({ content: '上移' }),
      down: f.MoveDown({ content: '下移' }),
    }),
    {
      // onAdd / onCopy / onRemove / onMoveUp / onMoveDown 均来自 ArrayBase 的 IArrayBaseProps
      componentProps: {
        onAdd: '{{ (index) => $recordAction("onAdd", index) }}',
        onCopy: '{{ (index) => $recordAction("onCopy", index) }}',
        onRemove: '{{ (index) => $recordAction("onRemove", index) }}',
        onMoveUp: '{{ (index) => $recordAction("onMoveUp", index) }}',
        onMoveDown: '{{ (index) => $recordAction("onMoveDown", index) }}',
      },
      properties: {
        add: f.Addition({ content: '新增成员' }),
      },
    }
  ),
  archived: f.ArrayItems(
    f.Object({
      index: f.Index(),
      name: f.Input({ title: '姓名' }),
      remove: f.Remove({ content: '删除' }),
    }),
    {
      title: '已归档（disabled）',
      componentProps: { disabled: true },
      properties: {
        add: f.Addition({ content: '新增成员' }),
      },
    }
  ),
})

const Demo = () => {
  const [form] = useState(() =>
    createForm<FormValues>({
      values: {
        lastAction: '',
        users: [{ name: 'Alice' }, { name: 'Bob' }],
        archived: [{ name: 'Carol' }],
      },
    })
  )
  const scope = useMemo(
    () => ({
      // `$` 前缀便于区分 scope 变量；不要与内置变量（如 `$record`）重名
      $recordAction: (action: string, index: number) => {
        form.setValuesIn('lastAction', `${action}: ${index}`)
      },
    }),
    [form]
  )

  return <SchemaForm schema={schema} form={form} scope={scope} />
}

export default Demo
