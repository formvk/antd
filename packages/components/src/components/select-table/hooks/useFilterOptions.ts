import { isArr, isFn } from '@formvk/shared'
import type { ReactNode } from 'react'
import { isValidElement, useMemo } from 'react'

type IFilterOption = boolean | ((keyword: string, option: any) => boolean)

function includes(test: ReactNode, search: string) {
  return toArray(test).join('').toUpperCase().includes(search)
}

function includesOption(option: any, search: string) {
  const searched = new Set()
  const searchOption = (target: any): boolean => {
    const keys = Object.keys(target || {})
    return keys.some(key => {
      if (key === '__level') {
        return false
      }
      const value = target[key]
      if (isValidElement(value)) return false
      if (key !== 'children' && !searched.has(value)) {
        if (typeof value === 'object') {
          searched.add(value)
          return searchOption(value)
        }
        return includes(value, search)
      }
      return false
    })
  }
  return searchOption(option)
}

function toArray<T>(value: T | T[]): T[] {
  if (isArr(value)) {
    return value
  }
  return value !== undefined ? [value] : []
}

const useFilterOptions = (
  options: any[],
  searchValue?: string | string[],
  filterOption?: IFilterOption,
  checkStrictly?: boolean
) =>
  useMemo(() => {
    if (!searchValue || filterOption === false) {
      return options
    }
    const filterFunc = isFn(filterOption)
      ? filterOption
      : (value: any, option: any) => includesOption(option, value.toUpperCase())
    // 阅读态把已选值数组作为 searchValue 传入，由自定义 filterOption 处理
    const keyword = searchValue as string

    const doFilter = (arr: any[]): any[] => {
      const filterArr: any[] = []
      arr?.forEach(item => {
        if (item?.children?.length) {
          const filterChildren = doFilter(item.children)
          if (filterChildren.length) {
            filterArr.push({ ...item, children: filterChildren })
          } else if (filterFunc(keyword, item) && checkStrictly !== false) {
            // 父子关系启用时，没有可用子元素，不添加父元素
            filterArr.push({ ...item, children: [] })
          }
        } else if (filterFunc(keyword, item)) {
          filterArr.push(item)
        }
      })
      return filterArr
    }

    return doFilter(options)
  }, [options, searchValue, filterOption, checkStrictly])

export { useFilterOptions }
