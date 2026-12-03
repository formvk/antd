import { SchemaForm } from '@formvk/antd'
import { createForm, createSchema } from '@formvk/react'
import { useState } from 'react'

import { f } from '@/form-components'

type FeedbackLayout = 'loose' | 'terse' | 'popover' | 'none'

interface FormValues {
  loose?: string
  terse?: string
  popover?: string
  none?: string
}

const createErrorField = (title: string, feedbackLayout: FeedbackLayout) =>
  f.Input({
    title,
    decoratorProps: {
      feedbackLayout,
      feedbackStatus: 'error',
      feedbackText: `${feedbackLayout} 布局的反馈信息`,
    },
  })

const schema = createSchema<FormValues>({
  loose: createErrorField('loose', 'loose'),
  terse: createErrorField('terse', 'terse'),
  popover: createErrorField('popover', 'popover'),
  none: createErrorField('none', 'none'),
})

const Demo = () => {
  const [form] = useState(() => createForm<FormValues>())

  return <SchemaForm schema={schema} form={form} layout="vertical" />
}

export default Demo
