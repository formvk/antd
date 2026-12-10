import { createForm, createSchema } from '@formvk/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Form } from '../index'
import { f, SchemaField } from './helpers'

const render = (node: ReactElement) => renderToStaticMarkup(node)

describe('新增基础字段', () => {
  it('AutoComplete / Mentions / Search / OTP 阅读态回显文本', () => {
    const form = createForm({
      readPretty: true,
      values: {
        keyword: 'react',
        mention: 'alice',
        search: 'formily',
        otp: '1234',
      },
    })
    const schema = createSchema({
      keyword: f.AutoComplete({ title: '自动完成' }),
      mention: f.Mentions({ title: '提及' }),
      search: f.Search({ title: '搜索' }),
      otp: f.OTP({ title: '验证码' }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('react')
    expect(html).toContain('alice')
    expect(html).toContain('formily')
    expect(html).toContain('1234')
    expect(html).not.toContain('<input ')
    expect(html).not.toContain('<textarea')
  })

  it('Slider / Rate / ColorPicker 使用专属阅读态', () => {
    const form = createForm({
      readPretty: true,
      values: {
        score: 30,
        range: [20, 60],
        rate: 4,
        color: '#1677ff',
      },
    })
    const schema = createSchema({
      score: f.Slider({ title: '滑动条' }),
      range: f.Slider({ title: '范围', componentProps: { range: true } }),
      rate: f.Rate({ title: '评分' }),
      color: f.ColorPicker({ title: '颜色' }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('20~60')
    expect(html).toContain('ant-rate-disabled')
    expect(html).toContain('#1677ff')
    expect(html).not.toContain('ant-slider')
    expect(html).not.toContain('ant-color-picker')
  })

  it('Slider / Rate / ColorPicker 默认渲染 antd 组件', () => {
    const form = createForm({
      values: {
        score: 30,
        rate: 4,
        color: '#1677ff',
      },
    })
    const schema = createSchema({
      score: f.Slider({ title: '滑动条' }),
      rate: f.Rate({ title: '评分' }),
      color: f.ColorPicker({ title: '颜色' }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('ant-slider')
    expect(html).toContain('ant-rate')
    expect(html).toContain('ant-color-picker')
  })

  it('InputNumber 阅读态 formatter 不会把空值渲染成 undefined', () => {
    const form = createForm({ readPretty: true, values: {} })
    const schema = createSchema({
      amount: f.InputNumber({
        title: '数量',
        componentProps: { formatter: (value: string | number | undefined) => `${value} 个` },
      }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).not.toContain('undefined')
    expect(html).toContain('N/A')
  })

  it('InputNumber 阅读态有值时正常应用 formatter', () => {
    const form = createForm({ readPretty: true, values: { amount: 3 } })
    const schema = createSchema({
      amount: f.InputNumber({
        title: '数量',
        componentProps: { formatter: (value: string | number | undefined) => `${value} 个` },
      }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('3 个')
  })
})
