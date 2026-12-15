import type { TableModel } from '@formvk/models'
import { Image } from 'antd'
import type { ImageProps } from 'antd'
import type { ReactNode } from 'react'

import { useTablePlaceholder } from '../../hooks'
import { createRender } from './createRender'
import type { RenderProps } from './types'

export interface ImageRenderOptions<
  Model extends TableModel = TableModel,
  Scope extends object = { [key: string]: any },
  Record extends object = Model['records'][number],
> extends Omit<ImageProps, 'src' | 'placeholder' | 'className' | 'style'> {
  /** 空值占位符，默认继承 CrudTable 的 placeholder */
  placeholder?: ReactNode
  /** 由单元格值推导图片地址 */
  format?: (props: RenderProps<Model, Scope, string, Record>) => string
}

/** 图片渲染：把 URL 渲染为 antd Image 缩略图，默认 32 × 32 */
export function image<
  Model extends TableModel = TableModel,
  Scope extends object = { [key: string]: any },
  Record extends object = Model['records'][number],
>(options: ImageRenderOptions<Model, Scope, Record> | ImageRenderOptions<Model, Scope, Record>['format'] = {}) {
  const config = typeof options === 'function' ? { format: options } : options
  const { format, alt = '', styles, width = 32, height = 32, ...rest } = config
  // styles.image 作用于图片元素，默认裁切填充；函数形式交由调用方完全接管
  const mergedStyles =
    typeof styles === 'function' ? styles : { ...styles, image: { objectFit: 'cover' as const, ...styles?.image } }

  return createRender<Model, Scope, string, Record>(props => {
    const placeholder = useTablePlaceholder(config.placeholder)
    const url = format && props.text ? format(props) : props.text

    return url ? (
      <Image {...rest} alt={alt} src={url} width={width} height={height} styles={mergedStyles} />
    ) : (
      placeholder
    )
  })
}
