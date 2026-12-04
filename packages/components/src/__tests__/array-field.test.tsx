import { createForm, createSchema } from '@formvk/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Form } from '../index'
import { f, SchemaField } from './helpers'

const render = (node: ReactElement) => renderToStaticMarkup(node)

const countInputs = (html: string) => (html.match(/<input /g) || []).length

describe('ArrayItems', () => {
  it('对象数组 push/remove 与原始数组 push 后正确渲染', async () => {
    const form = createForm({
      values: {
        users: [{ name: 'a' }],
        tags: ['x'],
      },
    })
    const schema = createSchema({
      users: f.ArrayItems(f.Object({ name: f.Input({ title: '姓名' }) })),
      tags: f.ArrayItems(f.Input()),
    })

    const renderForm = () =>
      render(
        <Form form={form}>
          <SchemaField schema={schema} />
        </Form>
      )

    let html = renderForm()
    expect(countInputs(html)).toBe(2)

    const usersField = form.query('users').take() as any
    await usersField.push({ name: 'b' })
    html = renderForm()
    expect(countInputs(html)).toBe(3)
    expect(html).toContain('value="b"')

    await usersField.remove(0)
    html = renderForm()
    expect(countInputs(html)).toBe(2)
    expect(html).not.toContain('value="a"')
    expect(html).toContain('value="b"')

    const tagsField = form.query('tags').take() as any
    await tagsField.push('y')
    html = renderForm()
    expect(countInputs(html)).toBe(3)
    expect(html).toContain('value="y"')
  })
})

describe('ArrayTable 分页', () => {
  const users = Array.from({ length: 11 }, (_, index) => ({ name: `user-${index}` }))
  const userTable = (options?: any) =>
    f.ArrayTable(
      f.Object({
        name: f.Column({ title: '姓名', properties: { name: f.Input() } }),
      }),
      options
    )
  const renderTable = (options?: any) => {
    const form = createForm({ values: { users } })
    return render(
      <Form form={form}>
        <SchemaField schema={createSchema({ users: userTable(options) })} />
      </Form>
    )
  }

  it('默认仅渲染当前页并显示分页器', () => {
    const html = renderTable()
    expect(html).toContain('value="user-9"')
    expect(html).not.toContain('value="user-10"')
    expect(html).toContain('formvk-array-table-pagination')
  })

  it('pagination=false 时渲染全部数据并隐藏分页器', () => {
    const html = renderTable({ componentProps: { pagination: false } })
    expect(html).toContain('value="user-10"')
    expect(html).not.toContain('formvk-array-table-pagination')
  })

  it('行 key 优先使用内核 recordKey，并保留全局索引', () => {
    const form = createForm({
      values: {
        users: [
          { id: 'a', name: 'alice' },
          { id: 'b', name: 'bob' },
        ],
      },
    })
    const schema = createSchema({
      users: f.ArrayTable(
        f.Object({
          id: f.Input({ hidden: true }),
          name: f.Column({ title: '姓名', properties: { name: f.Input() } }),
        }),
        { recordKey: 'id' }
      ),
    })
    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )
    expect(html).toContain('data-row-key="a"')
    expect(html).toContain('data-row-key="b"')
    expect(html).toContain('data-index="0"')
    expect(html).toContain('data-index="1"')
    // 拖拽与样式定位使用全局索引，而不是业务 rowKey
    expect(html).toContain('formvk-array-table-row-1')
    expect(html).toContain('formvk-array-table-row-2')
  })
})

describe('renderTitle', () => {
  it('ArrayCards / ArrayCollapse / ArrayTabs 使用自定义标题', () => {
    const form = createForm({
      values: { cards: [{}], collapse: [{}], tabs: [{}] },
    })
    const renderTitle = (prefix: string) => (_field: unknown, index: number) => `${prefix}-${index}`
    const schema = createSchema({
      cards: f.ArrayCards(f.Object({ name: f.Input() }), {
        componentProps: { renderTitle: renderTitle('卡片') },
      }),
      collapse: f.ArrayCollapse(f.Object({ name: f.Input() }), {
        componentProps: { renderTitle: renderTitle('面板') },
      }),
      tabs: f.ArrayTabs(f.Object({ name: f.Input() }), {
        componentProps: { renderTitle: renderTitle('标签') },
      }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('卡片-0')
    expect(html).toContain('面板-0')
    expect(html).toContain('标签-0')
  })
})
