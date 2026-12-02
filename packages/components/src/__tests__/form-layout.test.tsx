import { createForm, createSchema } from '@formvk/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Form } from '../index'
import { f, SchemaField } from './helpers'

const render = (node: ReactElement) => renderToStaticMarkup(node)

const renderForm = (formProps: Record<string, any> = {}, decoratorProps: Record<string, any> = {}) => {
  const form = createForm({ values: { name: 'alice' } })
  const schema = createSchema({
    name: f.Input({
      title: '姓名',
      required: true,
      description: '用于展示',
      decoratorProps,
    }),
  })
  return render(
    <Form form={form} {...formProps}>
      <SchemaField schema={schema} />
    </Form>
  )
}

describe('Form 布局渲染', () => {
  it('默认直接渲染 form 根节点，不再额外包裹 div', () => {
    const html = renderForm()
    expect(html.startsWith('<form')).toBe(true)
    expect(html).toContain('ant-form-horizontal')
    expect(html).not.toMatch(/^<div[^>]*><form/)
  })

  it('labelAlign 支持 start / end，labelCol / wrapperCol 支持 ColProps', () => {
    const html = renderForm({
      labelAlign: 'start',
      labelCol: { span: 6, offset: 1 },
      wrapperCol: { span: 10 },
    })
    expect(html).toContain('ant-formvk-item-label-align-start')
    expect(html).toContain('ant-col-6')
    expect(html).toContain('ant-col-offset-1')
    expect(html).toContain('ant-col-10')
    expect(html).toContain('ant-formvk-item-control-col')
  })

  it('wrapperCol 只配置 offset 时控件仍占满剩余空间', () => {
    const html = renderForm({ wrapperCol: { offset: 1 } })
    expect(html).toContain('ant-col-offset-1')
    expect(html).not.toContain('ant-formvk-item-control-col')
  })

  it('direction 同步到根节点 dir 与 rtl 类', () => {
    const html = renderForm({ direction: 'rtl' })
    expect(html).toContain('dir="rtl"')
    expect(html).toContain('ant-form-rtl')
  })

  it('classNames / styles 覆盖 root / label / content / help / helpItem / extra', () => {
    const html = renderForm(
      {
        classNames: {
          root: 'root-cls',
          label: 'label-cls',
          content: 'content-cls',
          help: 'help-cls',
          helpItem: 'help-item-cls',
          extra: 'extra-cls',
        },
        styles: {
          label: { color: 'rgb(1, 2, 3)' },
          content: { padding: '3px' },
          extra: { fontStyle: 'italic' },
        },
      },
      { feedbackStatus: 'error', feedbackText: '错误提示' }
    )
    expect(html).toContain('root-cls')
    expect(html).toContain('label-cls')
    expect(html).toContain('content-cls')
    expect(html).toContain('help-cls')
    expect(html).toContain('help-item-cls')
    expect(html).toContain('extra-cls')
    expect(html).toContain('color:rgb(1, 2, 3)')
    expect(html).toContain('padding:3px')
  })

  it('字段级 classNames / styles 覆盖表单级配置', () => {
    const html = renderForm(
      {
        classNames: { label: 'form-label' },
        styles: { label: { color: 'red' } },
      },
      {
        classNames: { label: 'item-label' },
        styles: { label: { color: 'blue' } },
      }
    )
    expect(html).toContain('form-label')
    expect(html).toContain('item-label')
    expect(html).toContain('style="color:blue"')
  })
})
