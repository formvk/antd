import type { Field } from '@formvk/core'
import { useField } from '@formvk/react'
import { observer, type ReactFC } from '@formvk/reactive-react'
import { isArr, isValid, toArr } from '@formvk/shared'
import { Popover, Rate, Space, Tag } from 'antd'
import type {
  CascaderProps,
  ColorPickerProps,
  DatePickerProps,
  InputNumberProps,
  InputProps,
  RateProps,
  SelectProps,
  SliderRangeProps,
  SliderSingleProps,
  TimePickerProps,
  TimeRangePickerProps,
  TreeSelectProps,
} from 'antd'
import type { DefaultOptionType } from 'antd/es/cascader'
import type { RangePickerProps as DateRangePickerProps } from 'antd/es/date-picker'
import cls from 'classnames'
import type { FC, HTMLAttributes, PropsWithChildren, ReactNode } from 'react'

import { usePlaceholder, usePrefixCls } from '../../hooks'
import { formatDayjsValue } from '../../shared'
import { useStyle } from './style'

export { Placeholder, PlaceholderContext, usePlaceholder } from '../../hooks'

interface IReadPrettyTag {
  key: string | number
  label: ReactNode
}

interface ReadPrettyTagsProps {
  tags: IReadPrettyTag[]
  maxTagCount?: number | 'responsive'
}

/**
 * 阅读态标签列表：超过 maxTagCount 的部分折叠为 `+N`，
 * hover 时通过 Popover 展示剩余标签。
 */
const ReadPrettyTags: FC<ReadPrettyTagsProps> = props => {
  // 阅读态没有布局测量能力，'responsive' 视为不限制
  const limit = typeof props.maxTagCount === 'number' ? Math.max(0, props.maxTagCount) : props.tags.length
  const visibleTags = props.tags.slice(0, limit)
  const restTags = props.tags.slice(limit)
  return (
    <>
      {visibleTags.map(tag => (
        <Tag key={tag.key}>{tag.label}</Tag>
      ))}
      {restTags.length > 0 && (
        <Popover
          content={
            <Space size={[4, 4]} wrap>
              {restTags.map(tag => (
                <Tag key={tag.key}>{tag.label}</Tag>
              ))}
            </Space>
          }
        >
          <Tag>+{restTags.length}</Tag>
        </Popover>
      )}
    </>
  )
}

export const TextInput: FC<PropsWithChildren<InputProps>> = observer(props => {
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  return (
    <Space className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {props.addonBefore}
      {props.prefix}
      {usePlaceholder(props.value)}
      {props.suffix}
      {props.addonAfter}
    </Space>
  )
})

export const TextInputNumber: FC<PropsWithChildren<InputNumberProps>> = observer(props => {
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  return (
    <Space className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {props.addonBefore}
      {props.prefix}
      {usePlaceholder(
        props.formatter
          ? props.formatter(String(props.value), {
              userTyping: false,
              input: '',
            })
          : props.value
      )}
      {props['suffix']}
      {props.addonAfter}
    </Space>
  )
})

export const TextSelect: FC<PropsWithChildren<SelectProps<any>>> = observer(props => {
  const field = useField<Field>()
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)

  const dataSource: any[] = field?.dataSource?.length ? field.dataSource : props?.options?.length ? props.options : []
  const placeholder = usePlaceholder()
  const getSelected = () => {
    const value = props.value
    if (props.mode === 'multiple' || props.mode === 'tags') {
      if (props.labelInValue) {
        return isArr(value) ? value : []
      } else {
        return isArr(value) ? value.map(val => ({ label: val, value: val })) : []
      }
    } else {
      if (props.labelInValue) {
        return isValid(value) ? [value] : []
      } else {
        return isValid(value) ? [{ label: value, value }] : []
      }
    }
  }

  const getLabel = (target: any) => {
    const labelKey = props.fieldNames?.label || 'label'
    return (
      dataSource?.find(item => {
        const valueKey = props.fieldNames?.value || 'value'
        return item[valueKey] == target?.value
      })?.[labelKey] ||
      target.label ||
      placeholder
    )
  }

  const getLabels = () => {
    const selected = getSelected()
    if (!selected.length) return placeholder
    return (
      <ReadPrettyTags
        maxTagCount={props.maxTagCount}
        tags={selected.map((item, key) => ({
          key: item?.value ?? key,
          label: getLabel(item),
        }))}
      />
    )
  }
  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {getLabels()}
    </div>
  )
})

export const TextTreeSelect: FC<PropsWithChildren<TreeSelectProps<any>>> = observer(props => {
  const field = useField<Field>()
  const placeholder = usePlaceholder()
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const dataSource = field?.dataSource?.length ? field.dataSource : props?.treeData?.length ? props.treeData : []
  const getSelected = () => {
    const value = props.value
    // treeCheckable 模式下值同样为数组，需与 multiple 一样按多值处理
    if (props.multiple || props.treeCheckable) {
      if (props.labelInValue) {
        return isArr(value) ? value : []
      } else {
        return isArr(value) ? value.map(val => ({ label: val, value: val })) : []
      }
    } else {
      if (props.labelInValue) {
        return isValid(value) ? [value] : []
      } else {
        return isValid(value) ? [{ label: value, value }] : []
      }
    }
  }

  const findLabel = (value: any, treeData: any[], treeNodeLabelProp?: string): ReactNode => {
    const valueKey = props.fieldNames?.value || 'value'
    const labelKey = treeNodeLabelProp || props.fieldNames?.label || 'title'
    for (let i = 0; i < treeData?.length; i++) {
      const item = treeData[i]
      if (item?.[valueKey] === value) {
        return item?.[labelKey]
      } else {
        const childLabel: ReactNode = findLabel(value, item?.children, treeNodeLabelProp)
        if (childLabel) return childLabel
      }
    }
  }

  const getLabels = () => {
    const selected = getSelected()
    if (!selected?.length) return <Tag>{placeholder}</Tag>
    return (
      <ReadPrettyTags
        maxTagCount={props.maxTagCount}
        tags={selected.map(({ value, label }, key) => ({
          key: value ?? key,
          label: findLabel(value, dataSource, props.treeNodeLabelProp) || label || placeholder,
        }))}
      />
    )
  }
  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {getLabels()}
    </div>
  )
})

export const TextCascader: FC<PropsWithChildren<CascaderProps<any>>> = observer(props => {
  const field = useField<Field>()
  const placeholder = usePlaceholder()
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const dataSource: any[] = field?.dataSource?.length ? field.dataSource : props?.options?.length ? props.options : []
  const findSelectedItem = (items: DefaultOptionType[], val: string | number) => {
    return items.find(item => item.value == val)
  }
  const findSelectedItems = (
    sources: DefaultOptionType[],
    selectedValues: Array<string[] | number[]>
  ): Array<any[]> => {
    return selectedValues.map(value => {
      const result: Array<DefaultOptionType> = []
      let items = sources
      value.forEach(val => {
        const selectedItem = findSelectedItem(items, val)
        result.push({
          label: selectedItem?.label ?? '',
          value: selectedItem?.value,
        })
        items = selectedItem?.children ?? []
      })
      return result
    })
  }
  const getSelected = () => {
    const val = toArr(props.value)
    // unified conversion to multi selection mode
    return props.multiple ? val : val.length ? [val] : []
  }
  const getLabels = () => {
    const values = findSelectedItems(dataSource, getSelected()).filter(val => val.length)
    if (!values.length) return placeholder
    return (
      <ReadPrettyTags
        maxTagCount={props.maxTagCount}
        tags={values.map((val, key) => ({
          key,
          label: val.map(item => item.label).join('/'),
        }))}
      />
    )
  }
  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {getLabels()}
    </div>
  )
})

export const TextSlider: FC<PropsWithChildren<SliderSingleProps | SliderRangeProps>> = props => {
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const value = isArr(props.value) ? props.value.join('~') : props.value
  const display = usePlaceholder(value)
  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {display}
    </div>
  )
}

export const TextRate: FC<PropsWithChildren<RateProps>> = props => {
  const placeholder = usePlaceholder()
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const content = isValid(props.value) ? (
    <Rate disabled value={props.value} count={props.count} allowHalf={props.allowHalf} character={props.character} />
  ) : (
    placeholder
  )
  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {content}
    </div>
  )
}

export const TextColorPicker: FC<PropsWithChildren<ColorPickerProps>> = props => {
  const placeholder = usePlaceholder()
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const value = isValid(props.value) ? String(props.value) : undefined
  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {isValid(value) ? <Tag color={value}>{value}</Tag> : placeholder}
    </div>
  )
}

export const TextDatePicker: FC<PropsWithChildren<DatePickerProps>> = props => {
  const placeholder = usePlaceholder()
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const getLabels = () => {
    const labels = formatDayjsValue(props.value, props.format, placeholder)
    return isArr(labels) ? labels.join('~') : labels
  }
  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {getLabels()}
    </div>
  )
}

export const TextDateRangePicker: FC<PropsWithChildren<DateRangePickerProps>> = props => {
  const placeholder = usePlaceholder()
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const getLabels = () => {
    const labels = formatDayjsValue(props.value, props.format, placeholder)
    return isArr(labels) ? labels.join('~') : labels
  }
  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {getLabels()}
    </div>
  )
}

export const TextTimePicker: ReactFC<TimePickerProps> = props => {
  const placeholder = usePlaceholder()
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const getLabels = () => {
    const labels = formatDayjsValue(props.value, props.format, placeholder)
    return isArr(labels) ? labels.join('~') : labels
  }
  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {getLabels()}
    </div>
  )
}

export const TextTimeRangePicker: FC<PropsWithChildren<TimeRangePickerProps>> = props => {
  const placeholder = usePlaceholder()
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)
  const getLabels = () => {
    const labels = formatDayjsValue(props.value, props.format, placeholder)
    return isArr(labels) ? labels.join('~') : labels
  }
  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {getLabels()}
    </div>
  )
}

export interface ITextProps extends HTMLAttributes<HTMLDivElement> {
  prefixCls?: string
  value?: any
}

const InternalText: ReactFC<ITextProps> = observer((props: PropsWithChildren<ITextProps>) => {
  const prefixCls = usePrefixCls('form-text', props)
  const [hashId, cssVarCls] = useStyle(prefixCls)

  return (
    <div className={cls(prefixCls, hashId, cssVarCls, props.className)} style={props.style}>
      {usePlaceholder(props.value)}
    </div>
  )
})

export const Text = InternalText
