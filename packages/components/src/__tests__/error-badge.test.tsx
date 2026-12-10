import { createForm, createSchema } from '@formvk/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Form } from '../index'
import { f, SchemaField } from './helpers'

const render = (node: ReactElement) => renderToStaticMarkup(node)

const countOf = (html: string, text: string) => html.split(text).length - 1

describe('ArrayTabs 错误徽标', () => {
  it('只命中当前索引，不会把索引 10 的错误算到索引 1', async () => {
    const users = Array.from({ length: 12 }, (_, index) => ({
      name: index === 10 ? '' : `user-${index}`,
    }))
    const form = createForm({ values: { users } })
    const schema = createSchema({
      users: f.ArrayTabs(f.Object({ name: f.Input({ title: '姓名', required: true }) })),
    })
    const renderForm = () =>
      render(
        <Form form={form}>
          <SchemaField schema={schema} />
        </Form>
      )

    // 首次渲染挂载字段，再触发校验产生错误反馈
    renderForm()
    await form.validate().catch(() => {})

    const html = renderForm()
    expect(countOf(html, 'ant-badge-count-sm')).toBe(1)
    // 徽标应出现在第 11 个标签前、第 2 个标签后
    const badgeIndex = html.indexOf('ant-badge')
    expect(badgeIndex).toBeGreaterThan(html.indexOf('Untitled 2'))
    expect(badgeIndex).toBeLessThan(html.indexOf('Untitled 11'))
  })
})

describe('FormTab 错误徽标', () => {
  it('只统计所属标签页内的错误', async () => {
    const form = createForm({ values: { tabs: { setting: { password: '123456' } } } })
    const schema = createSchema({
      tabs: f.FormTab({
        properties: {
          user: f.TabPane({
            properties: { name: f.Input({ title: '姓名', required: true }) },
          }),
          setting: f.TabPane({
            properties: { password: f.Input({ title: '密码', required: true }) },
          }),
        },
      }),
    })
    const renderForm = () =>
      render(
        <Form form={form}>
          <SchemaField schema={schema} />
        </Form>
      )

    renderForm()
    await form.validate().catch(() => {})

    const html = renderForm()
    expect(countOf(html, 'ant-badge-count-sm')).toBe(1)
  })
})

describe('FormCollapse 错误徽标', () => {
  it('面板标题展示所属面板的错误数量', async () => {
    const form = createForm({ values: { panels: { contact: { email: 'a@example.com' } } } })
    const schema = createSchema({
      panels: f.FormCollapse({
        properties: {
          base: f.CollapsePanel({
            title: '基本信息',
            properties: { name: f.Input({ title: '姓名', required: true }) },
          }),
          contact: f.CollapsePanel({
            title: '联系方式',
            properties: { email: f.Input({ title: '邮箱' }) },
          }),
        },
      }),
    })
    const renderForm = () =>
      render(
        <Form form={form}>
          <SchemaField schema={schema} />
        </Form>
      )

    renderForm()
    await form.validate().catch(() => {})

    const html = renderForm()
    expect(countOf(html, 'ant-badge-count-sm')).toBe(1)
  })
})

describe('ArrayCollapse 错误徽标', () => {
  it('面板标题展示对应数组项的错误数量', async () => {
    const form = createForm({ values: { users: [{ name: '' }, { name: 'bob' }] } })
    const schema = createSchema({
      users: f.ArrayCollapse(f.Object({ name: f.Input({ title: '姓名', required: true }) })),
    })
    const renderForm = () =>
      render(
        <Form form={form}>
          <SchemaField schema={schema} />
        </Form>
      )

    renderForm()
    await form.validate().catch(() => {})

    const html = renderForm()
    expect(countOf(html, 'ant-badge-count-sm')).toBe(1)
  })
})
