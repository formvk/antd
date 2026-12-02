import { createForm, createSchema } from '@formvk/react'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { createFormCollapse, createFormStep, Form, FormItem } from '../index'
import type { RequiredMark } from '../index'
import { getSchemaComponentProps } from '../shared/component'
import { f, SchemaField } from './helpers'

const render = (node: ReactElement) => renderToStaticMarkup(node)

describe('SchemaField 基础渲染', () => {
  it('渲染 Input / Select，回填初始值并渲染 FormItem 标题', () => {
    const form = createForm({ values: { name: 'alice', role: 'admin' } })
    const schema = createSchema({
      name: f.Input({ title: '姓名' }),
      role: f.Select({
        title: '角色',
        enum: [
          { label: '管理员', value: 'admin' },
          { label: '访客', value: 'guest' },
        ],
      }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('value="alice"')
    expect(html).toContain('ant-select')
    expect(html).toContain('姓名')
    expect(html).toContain('data-formvk-item')
    expect(html).not.toContain('slots=')
  })

  it('readPretty 通过 Text 阅读态组件渲染纯文本，不渲染 input', () => {
    const form = createForm({ values: { name: 'bob' }, readPretty: true })
    const schema = createSchema({
      name: f.Input({ title: '名称' }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('bob')
    expect(html).not.toContain('<input ')
  })

  it('readPretty 下 Select 单选也渲染为 Tag', () => {
    const form = createForm({ values: { role: 'admin' }, readPretty: true })
    const schema = createSchema({
      role: f.Select({
        title: '角色',
        enum: [
          { label: '管理员', value: 'admin' },
          { label: '访客', value: 'guest' },
        ],
      }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('ant-tag')
    expect(html).toContain('管理员')
    expect(html).not.toContain('<input ')
  })

  it('readPretty 下 TreeSelect 递归查找节点 title，并支持 0 值', () => {
    const treeData = [
      { title: '研发部', value: 'dev', children: [{ title: '前端组', value: 'fe' }] },
      { title: '零号节点', value: 0 },
    ]
    const form = createForm({ values: { dept: 'fe', zero: 0, checkable: ['dev'] }, readPretty: true })
    const schema = createSchema({
      dept: f.TreeSelect({ title: '部门', enum: treeData }),
      zero: f.TreeSelect({ title: '零值', enum: treeData }),
      checkable: f.TreeSelect({ title: '勾选', enum: treeData, componentProps: { treeCheckable: true } }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('前端组')
    expect(html).toContain('零号节点')
    expect(html).toContain('研发部')
    expect(html).not.toContain('<input ')
  })

  it('readPretty 下 Cascader 每个选中项渲染为 Tag', () => {
    const options = [
      { label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz' }] },
      { label: '江苏', value: 'js', children: [{ label: '南京', value: 'nj' }] },
    ]
    const form = createForm({
      values: {
        region: ['zj', 'hz'],
        regions: [
          ['zj', 'hz'],
          ['js', 'nj'],
        ],
      },
      readPretty: true,
    })
    const schema = createSchema({
      region: f.Cascader({ title: '地区', enum: options }),
      regions: f.Cascader({ title: '多地区', enum: options, componentProps: { multiple: true } }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('ant-tag')
    expect(html).toContain('浙江/杭州')
    expect(html).toContain('江苏/南京')
    expect(html).not.toContain('<input ')
  })

  it('readPretty 下 maxTagCount 超出部分折叠为 +N', () => {
    const options = [
      { label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz' }] },
      { label: '江苏', value: 'js', children: [{ label: '南京', value: 'nj' }] },
    ]
    const form = createForm({
      values: {
        roles: ['admin', 'guest', 'user'],
        regions: [
          ['zj', 'hz'],
          ['js', 'nj'],
        ],
      },
      readPretty: true,
    })
    const schema = createSchema({
      roles: f.Select({
        title: '角色',
        enum: [
          { label: '管理员', value: 'admin' },
          { label: '访客', value: 'guest' },
          { label: '用户', value: 'user' },
        ],
        componentProps: { mode: 'multiple', maxTagCount: 1 },
      }),
      regions: f.Cascader({
        title: '地区',
        enum: options,
        componentProps: { multiple: true, maxTagCount: 1 },
      }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('管理员')
    expect(html).toContain('浙江/杭州')
    expect(html).toContain('+2')
    expect(html).not.toContain('<input ')
  })

  it('requiredMark 支持 optional / false / 自定义渲染', () => {
    const form = createForm({ values: {} })
    const schema = createSchema({
      username: f.Input({ title: '用户名', required: true }),
      nickname: f.Input({ title: '昵称' }),
    })
    const renderForm = (requiredMark: RequiredMark) =>
      render(
        <Form form={form} requiredMark={requiredMark}>
          <SchemaField schema={schema} />
        </Form>
      )

    const optionalHtml = renderForm('optional')
    expect(optionalHtml).not.toContain('ant-formvk-item-asterisk')
    expect(optionalHtml).toContain('(optional)')

    const hiddenHtml = renderForm(false)
    expect(hiddenHtml).not.toContain('ant-formvk-item-asterisk')
    expect(hiddenHtml).not.toContain('(optional)')

    const customHtml = renderForm((label, { required }: { required: boolean }) => (
      <span data-required={required}>{label}</span>
    ))
    expect(customHtml).toContain('data-required="true"')
    expect(customHtml).toContain('data-required="false"')
  })

  it('variant / size 通过 ConfigProvider 下发给字段控件', () => {
    const form = createForm({ values: {} })
    const schema = createSchema({
      name: f.Input({ title: '姓名' }),
    })

    const html = render(
      <Form form={form} variant="filled" size="large">
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('ant-input-filled')
    expect(html).toContain('ant-input-lg')
  })

  it('FormItem.Help 渲染标准错误提示并带滚动标记', () => {
    const html = render(<FormItem.Help status="error" text="请输入名称" />)

    expect(html).toContain('data-formvk-help="error"')
    expect(html).toContain('ant-formvk-item-error-help')
    expect(html).toContain('请输入名称')
  })

  it('容器组件通过 f 构造（FormGrid / TabPane / CollapsePanel）', () => {
    const form = createForm()
    const schema = createSchema({
      grid: f.FormGrid({
        properties: {
          g: f.Input({ title: 'G' }),
        },
      }),
      tabs: f.FormTab({
        properties: {
          pane: f.TabPane({
            properties: {
              t: f.Input({ title: 'T' }),
            },
          }),
        },
      }),
      collapse: f.FormCollapse({
        properties: {
          panel: f.CollapsePanel({
            properties: {
              c: f.Input({ title: 'C' }),
            },
          }),
        },
      }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('formvk-grid')
    expect(html).toContain('ant-tabs')
    expect(html).toContain('ant-collapse')
  })
})

describe('SchemaField 自定义组件引用', () => {
  it('函数组件 / memo 组件可渲染并接收字段值', () => {
    const form = createForm({ values: { c: 'hi' } })
    const CustomInput = (props: { value?: string }) => (
      <input className="custom-input" value={props.value ?? ''} readOnly />
    )
    const MemoBlock = () => <span className="memo-block" />
    const schema = createSchema({
      c: f.Field({ component: CustomInput }),
      m: f.Void({}, { component: MemoBlock }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('custom-input')
    expect(html).toContain('value="hi"')
    expect(html).toContain('memo-block')
  })
})

describe('SelectTable', () => {
  it('表格与列均通过 f 构造可正常渲染', () => {
    const form = createForm({ values: { rows: [1] } })
    const schema = createSchema({
      rows: f.SelectTable(
        f.Object({
          name: f.Column({
            title: '名称',
          }),
        }),
        {
          enum: [
            { key: 1, name: 'A' },
            { key: 2, name: 'B' },
          ],
        }
      ),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('ant-table')
    expect(html).toContain('名称')
  })
})

describe('getSchemaComponentProps', () => {
  it('过滤表达式形态的 componentProps 与表达式属性', () => {
    expect(getSchemaComponentProps('{{ $columnProps }}')).toEqual({})
    expect(
      getSchemaComponentProps({
        title: '{{ $columnTitle }}',
        width: 120,
        dataIndex: 'name',
      })
    ).toEqual({ width: 120, dataIndex: 'name' })
  })
})

describe('FormCollapse', () => {
  it('CollapsePanel 的 key 默认取属性名，header 默认取 schema title', () => {
    const formCollapse = createFormCollapse('base')
    const form = createForm()
    const schema = createSchema({
      panels: f.FormCollapse({
        componentProps: { formCollapse },
        properties: {
          base: f.CollapsePanel({
            title: '基本信息',
            properties: { name: f.Input({ title: '姓名' }) },
          }),
          contact: f.CollapsePanel({
            title: '联系方式',
            properties: { email: f.Input({ title: '邮箱' }) },
          }),
        },
      }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('基本信息')
    expect(html).toContain('联系方式')
    // key 默认取属性名，activeKey 'base' 能命中并渲染对应面板内容
    expect(html).toContain('姓名')
  })
})

describe('FormStep', () => {
  it('步骤标题与描述直接读取 StepPane schema，componentProps 可覆盖', () => {
    const formStep = createFormStep()
    const form = createForm()
    const schema = createSchema({
      steps: f.FormStep({
        componentProps: { formStep },
        properties: {
          first: f.StepPane({
            title: '基本信息',
            description: '填写账号信息',
            properties: { username: f.Input() },
          }),
          second: f.StepPane({
            title: '联系方式',
            description: '填写联系信息',
            componentProps: { title: '覆盖标题' },
            properties: { email: f.Input() },
          }),
        },
      }),
    })

    const html = render(
      <Form form={form}>
        <SchemaField schema={schema} />
      </Form>
    )

    expect(html).toContain('基本信息')
    expect(html).toContain('填写账号信息')
    expect(html).toContain('覆盖标题')
    expect(html).toContain('填写联系信息')
  })
})
