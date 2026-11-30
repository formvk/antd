import { SchemaField, createForm, createSchema, createSchemaOptions } from '@formvk/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Form, arrayComponents, fieldComponents, voidComponents } from '../index'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const render = (node: ReactElement) => renderToStaticMarkup(node)

/** 元组 items：第一项为姓名，第二项为邮箱 */
const tuple = () => [f.Object({ name: f.Input({ title: '姓名' }) }), f.Object({ email: f.Input({ title: '邮箱' }) })]

const renderUsers = (usersSchema: any, values: any[]) => {
  const form = createForm({ values: { users: values } })
  return render(
    <OptionsProvider>
      <Form form={form}>
        <SchemaField schema={createSchema({ users: usersSchema })} />
      </Form>
    </OptionsProvider>
  )
}

const expectTupleFields = (html: string) => {
  expect(html).toContain('姓名')
  expect(html).toContain('邮箱')
  expect(html).toContain('alice')
  expect(html).toContain('bob@example.com')
}

const countOf = (html: string, text: string) => html.split(text).length - 1

/** 4 条数据、2 个元素的元组：越界索引 2 落在 items[0]，索引 3 落在 items[1] */
const outOfRangeValues = [
  { name: 'alice' },
  { email: 'bob@example.com' },
  { name: 'carol' },
  { email: 'dave@example.com' },
]

const itemCreators: [string, (options?: any) => any][] = [
  ['ArrayItems', options => f.ArrayItems(tuple(), options)],
  ['ArrayCards', options => f.ArrayCards(tuple(), options)],
  ['ArrayCollapse', options => f.ArrayCollapse(tuple(), options)],
  ['ArrayTabs', options => f.ArrayTabs(tuple(), options)],
]

describe('数组组件支持 items 数组（元组）', () => {
  it('ArrayItems 按索引匹配 items schema', () => {
    expectTupleFields(renderUsers(f.ArrayItems(tuple()), [{ name: 'alice' }, { email: 'bob@example.com' }]))
  })

  it('ArrayCards 按索引匹配 items schema', () => {
    expectTupleFields(renderUsers(f.ArrayCards(tuple()), [{ name: 'alice' }, { email: 'bob@example.com' }]))
  })

  it('ArrayCollapse 按索引匹配 items schema', () => {
    expectTupleFields(renderUsers(f.ArrayCollapse(tuple()), [{ name: 'alice' }, { email: 'bob@example.com' }]))
  })

  it('ArrayTabs 按索引匹配 items schema', () => {
    expectTupleFields(renderUsers(f.ArrayTabs(tuple()), [{ name: 'alice' }, { email: 'bob@example.com' }]))
  })

  it('ArrayTable 合并 items 元组中的列', () => {
    const html = renderUsers(
      f.ArrayTable([
        f.Object({
          name: f.Column({ componentProps: { title: '姓名', dataIndex: 'name' }, properties: { name: f.Input() } }),
        }),
        f.Object({
          email: f.Column({ componentProps: { title: '邮箱', dataIndex: 'email' }, properties: { email: f.Input() } }),
        }),
      ]),
      [{ name: 'alice' }, { email: 'bob@example.com' }]
    )
    expect(html).toContain('姓名')
    expect(html).toContain('邮箱')
  })
})

describe.each(itemCreators)('%s 元组越界时的 schema 取用策略', (_, create) => {
  it('默认 first：越界项复用 items[0]', () => {
    const html = renderUsers(create(), outOfRangeValues)

    expect(countOf(html, '姓名')).toBe(3)
    expect(countOf(html, '邮箱')).toBe(1)
    expect(html).not.toContain('dave@example.com')
  })

  it('loop：越界项按索引循环取 items', () => {
    const html = renderUsers(create({ componentProps: { itemSchemaMode: 'loop' } }), outOfRangeValues)

    expect(countOf(html, '姓名')).toBe(2)
    expect(countOf(html, '邮箱')).toBe(2)
    expect(html).toContain('dave@example.com')
  })
})
