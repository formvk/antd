import { PopupModel } from '@formvk/models'
import { createForm, createSchema } from '@formvk/react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Form, PopoverForm } from '../index'
import { f, SchemaField } from './helpers'

describe('ArrayItems 交互', () => {
  it('点击新增 / 删除按钮后数组值与渲染同步', () => {
    const form = createForm({ values: { users: [{ name: 'alice' }] } })
    const schema = createSchema({
      users: f.ArrayItems(f.Object({ name: f.Input({ title: '姓名' }), remove: f.Remove({}) }), {
        properties: {
          addition: f.Addition({}),
        },
      }),
    })

    const { container } = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    fireEvent.click(container.querySelector('[class*="array-base-addition"]') as HTMLElement)
    expect(form.values.users).toHaveLength(2)
    expect(container.querySelectorAll('[class*="array-base-remove"]')).toHaveLength(2)

    fireEvent.click(container.querySelectorAll('[class*="array-base-remove"]')[0] as HTMLElement)
    expect(form.values.users).toHaveLength(1)
    expect(container.querySelectorAll('[class*="array-base-remove"]')).toHaveLength(1)
  })
})

describe('FormStep 交互', () => {
  it('点击步骤条切换当前步骤内容（内部兜底实例）', () => {
    const form = createForm({ values: {} })
    const schema = createSchema({
      step: f.FormStep({
        properties: {
          base: f.StepPane({ title: '基础', properties: { name: f.Input({ title: '姓名' }) } }),
          contact: f.StepPane({ title: '联系', properties: { email: f.Input({ title: '邮箱' }) } }),
        },
      }),
    })

    render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(screen.getByText('姓名')).toBeTruthy()
    expect(screen.queryByText('邮箱')).toBeNull()

    fireEvent.click(screen.getByText('联系'))

    expect(screen.getByText('邮箱')).toBeTruthy()
    expect(screen.queryByText('姓名')).toBeNull()
  })
})

describe('SelectTable 交互', () => {
  it('点击行后选中并把主键写回表单值', () => {
    const form = createForm({ values: { users: [] } })
    const schema = createSchema({
      users: f.SelectTable(f.Object({ label: f.Column({ title: '名称' }) }), {
        title: '用户',
        enum: [
          { key: 1, label: 'Alice', value: 1 },
          { key: 2, label: 'Bob', value: 2 },
        ],
      }),
    })

    render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    fireEvent.click(screen.getByText('Alice'))
    expect(form.values.users).toEqual([1])

    fireEvent.click(screen.getByText('Bob'))
    expect(form.values.users).toEqual([1, 2])

    fireEvent.click(screen.getByText('Alice'))
    expect(form.values.users).toEqual([2])
  })
})

describe('ArrayTable Operations 交互', () => {
  it('操作列渲染删除 / 上下移按钮并更新数组值', () => {
    const form = createForm({ values: { users: [{ name: 'a' }, { name: 'b' }] } })
    const schema = createSchema({
      users: f.ArrayTable(
        f.Object({
          name: f.Column({ title: '姓名', properties: { name: f.Input({ title: '姓名' }) } }),
          operations: f.Operations({
            title: '操作',
            properties: {
              remove: f.Remove({ content: '删除' }),
              up: f.MoveUp(),
              down: f.MoveDown(),
            },
          }),
        })
      ),
    })

    const { container } = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(screen.getAllByText('删除')).toHaveLength(2)
    expect(container.querySelectorAll('[class*="array-table-operations"]')).toHaveLength(2)

    fireEvent.click(container.querySelectorAll('[class*="array-base-move-down"]')[0] as HTMLElement)
    expect(form.values.users.map((user: { name: string }) => user.name)).toEqual(['b', 'a'])

    fireEvent.click(screen.getAllByText('删除')[0])
    expect(form.values.users).toHaveLength(1)
  })
})

describe('PopoverForm 交互', () => {
  it('点击锚点打开弹层并重建表单实例', () => {
    const popup = new PopupModel(async () => true)
    const before = popup.form

    render(
      <PopoverForm popup={popup} trigger="click">
        <button type="button">打开</button>
      </PopoverForm>
    )

    expect(popup.visible).toBe(false)
    fireEvent.click(screen.getByText('打开'))
    expect(popup.visible).toBe(true)
    expect(popup.form).not.toBe(before)
  })
})
