import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antd'
import { createForm, createSchema, createSchemaOptions, observer, SchemaField } from '@formvk/react'
import { Slider } from 'antd'
import { useState } from 'react'

import { withDemoTheme } from './DemoTheme'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface FormValues {
  direction: 'ltr' | 'rtl'
  username?: string
  email?: string
  role?: 'admin' | 'guest'
  remark?: string
}

const schema = createSchema<FormValues>({
  // 顶部配置字段，直接消费表单数据驱动表单方向
  direction: f.Segmented({
    title: 'direction',
    enum: [
      { label: 'ltr', value: 'ltr' },
      { label: 'rtl', value: 'rtl' },
    ],
  }),
  username: f.Input({ title: '用户名' }),
  email: f.Input({ title: '邮箱' }),
  role: f.Select({
    title: '角色',
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
  remark: f.Input({ title: '备注' }),
})

const Demo = observer(() => {
  const [form] = useState(() => createForm<FormValues>({ values: { direction: 'ltr' } }))
  const [width, setWidth] = useState(520)

  return (
    <OptionsProvider>
      <div style={{ width, maxWidth: '100%' }}>
        <label style={{ display: 'block', marginBottom: 12 }}>
          容器宽度：{width}px
          <Slider min={320} max={860} value={width} onChange={setWidth} />
        </label>
        {/* 数组按 breakpoints 生效：宽屏 inline/左对齐，窄屏 vertical/右对齐 */}
        <Form
          form={form}
          direction={form.values.direction}
          layout={['vertical', 'horizontal', 'inline']}
          labelAlign={['left', 'right', 'right']}
          labelCol={[24, 6, 6]}
          wrapperCol={[24, 12, 12]}
          breakpoints={[480, 720]}
          spaceGap={12}
          gridColumnGap={16}
          gridRowGap={8}
        >
          <SchemaField schema={schema} />
        </Form>
      </div>
    </OptionsProvider>
  )
})

export default withDemoTheme(Demo)
