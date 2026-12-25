import { uid, clone, toArr } from '@formvk/shared'

import type { IDataSourceItem, INodeItem } from './types'

export interface INode {
  key?: string
  map?: any
  children?: INode[]
}

export const traverseTree = (data: any[], callback: (dataItem: any, i: number, data: any[]) => any) => {
  for (let i = 0; i < data.length; i++) {
    callback(data[i], i, data)
    if (data[i]?.children) {
      traverseTree(data[i]?.children || [], callback)
    }
  }
}

export const transformValueToData = (value: IDataSourceItem[]): INodeItem[] => {
  const data: any[] = clone(value)
  traverseTree(data, (_item, i, dataSource) => {
    const dataItem: INodeItem = {
      key: '',
      duplicateKey: '',
      map: [] as { label: string; value: any }[],
      children: [] as INodeItem[],
    }
    for (const [key, val] of Object.entries(dataSource[i] || {})) {
      if (key !== 'children') dataItem.map!.push({ label: key, value: val })
    }
    const uuid = uid()
    dataItem.key = uuid
    dataItem.duplicateKey = uuid
    dataItem.children = dataSource[i].children || []
    dataSource[i] = dataItem
  })
  return data as INodeItem[]
}

export const transformDataToValue = (data: INodeItem[]): IDataSourceItem[] => {
  const value: any[] = clone(data)
  traverseTree(value, (_item, i, dataSource) => {
    const valueItem: IDataSourceItem = {
      children: [],
    }
    toArr(dataSource[i].map).forEach((item: { label: string; value: any }) => {
      if (item.label) (valueItem as any)[item.label] = item.value
    })
    valueItem.children = dataSource[i]?.children || []
    dataSource[i] = valueItem
  })
  return value as IDataSourceItem[]
}
