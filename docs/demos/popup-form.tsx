import { PopupForm, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { PopupModel } from '@formvk/models'
import { FormProvider, createForm, createSchema, createSchemaOptions, observer, SchemaField } from '@formvk/react'
import { Button, Space } from 'antd'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface FormValues {
  username?: string
  email?: string
}

const schema = createSchema<FormValues>({
  username: f.Input({ title: '用户名', required: true }),
  email: f.Input({ title: '邮箱', required: true }),
})

interface ConfigFormValues {
  type: 'modal' | 'drawer'
}

const configSchema = createSchema<ConfigFormValues>({
  type: f.Segmented({
    title: '容器类型',
    enum: [
      { label: 'Modal', value: 'modal' },
      { label: 'Drawer', value: 'drawer' },
    ],
  }),
})

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const Demo = observer(() => {
  const [configForm] = useState(() => createForm<ConfigFormValues>({ values: { type: 'modal' } }))
  const [result, setResult] = useState('')
  const [popup] = useState(
    () =>
      new PopupModel(async (values: Record<string, unknown>) => {
        await delay(400)
        setResult(`保存成功：${JSON.stringify(values)}`)
        return true
      })
  )
  const type = configForm.values.type

  return (
    <OptionsProvider>
      <div style={{ display: 'grid', gap: 12 }}>
        <FormProvider form={configForm}>
          <SchemaField schema={configSchema} />
        </FormProvider>
        <Space>
          <Button type="primary" onClick={() => popup.open()}>
            新增用户
          </Button>
        </Space>
        {type === 'modal' ? (
          <PopupForm type="modal" popup={popup} title="新增用户" schema={schema} />
        ) : (
          <PopupForm type="drawer" popup={popup} title="新增用户" schema={schema} />
        )}
        {result ? <div style={{ color: 'var(--vp-c-green-1, #389e0d)' }}>{result}</div> : null}
      </div>
    </OptionsProvider>
  )
})

export default withDemoTheme(Demo)
