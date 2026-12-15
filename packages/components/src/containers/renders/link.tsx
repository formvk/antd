import type { TableModel } from '@formvk/models'
import { Button } from 'antd'
import type { ButtonProps } from 'antd'
import type { ReactNode } from 'react'

import { useTablePlaceholder } from '../../hooks'
import { createRender } from './createRender'
import type { RenderProps } from './types'
import { renderPlaceholder } from './utils'

export interface LinkRenderOptions<
  Model extends TableModel = TableModel,
  Scope extends object = { [key: string]: any },
  Record extends object = Model['records'][number],
> extends Omit<ButtonProps, 'href' | 'children' | 'type'> {
  /** 空值占位符，默认继承 CrudTable 的 placeholder */
  placeholder?: ReactNode
  /** 由单元格值推导链接地址，默认使用单元格值 */
  format?: (props: RenderProps<Model, Scope, string, Record>) => string
}

/** 链接渲染，使用 antd Button 的 link 形态，默认新窗口打开 */
export function link<
  Model extends TableModel = TableModel,
  Scope extends object = { [key: string]: any },
  Record extends object = Model['records'][number],
>(options: LinkRenderOptions<Model, Scope, Record> | LinkRenderOptions<Model, Scope, Record>['format'] = {}) {
  const config = typeof options === 'function' ? { format: options } : options
  const { placeholder: _placeholder, format, target = '_blank', rel = 'noopener noreferrer', ...rest } = config

  return createRender<Model, Scope, string, Record>(props => {
    const placeholder = useTablePlaceholder(_placeholder)
    const url = format && props.text ? format(props) : props.text

    if (!url) {
      return <>{renderPlaceholder(props.text, placeholder)}</>
    }

    return (
      <Button {...rest} type="link" href={url} target={target} rel={rel}>
        {renderPlaceholder(props.text, url)}
      </Button>
    )
  })
}
