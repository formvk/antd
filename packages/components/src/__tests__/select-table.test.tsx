import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { useFilterOptions } from '../components/select-table/hooks'

const dataSource = [
  { key: 1, name: 'Alice', age: 24 },
  { key: 2, name: 'Bob', age: 28 },
]

const FilterProbe = (props: { search?: string; filterOption?: (keyword: string, option: any) => boolean }) => {
  const filtered = useFilterOptions(dataSource, props.search, props.filterOption)
  return <span>{filtered.map(item => item.name).join(',')}</span>
}

describe('useFilterOptions', () => {
  it('自定义 filterOption 按 (keyword, option) 签名过滤', () => {
    const html = renderToStaticMarkup(
      <FilterProbe search="Al" filterOption={(keyword, option) => option.name.includes(keyword)} />
    )

    expect(html).toContain('Alice')
    expect(html).not.toContain('Bob')
  })
})
