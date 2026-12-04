import { ConfigProvider } from 'antd'
import type { ColProps } from 'antd'
import cls from 'classnames'
import { createElement, useContext, useMemo } from 'react'
import type { CSSProperties, ElementType, FC, FormEventHandler, PropsWithChildren, ReactNode } from 'react'

import {
  FormLayoutDeepContext,
  FormLayoutShallowContext,
  useFormDeepLayout,
  useFormShallowLayout,
  usePrefixCls,
} from '../../hooks'
import type { IFormSemanticClassNames, IFormSemanticStyles } from './semantic'
import { mergeFormClassNames, mergeFormStyles, stripFormSemanticRoot } from './semantic'
import { useResponsiveFormLayout } from './useResponsiveFormLayout'

export type { IFormSemanticClassNames, IFormSemanticStyles } from './semantic'

/** 必填标记的展示方式，与 antd Form 的 requiredMark 一致 */
export type RequiredMark = boolean | 'optional' | ((label: ReactNode, info: { required: boolean }) => ReactNode)

/** 表单内控件的变体形态，与 antd Form 的 variant 一致 */
export type FormVariant = 'outlined' | 'filled' | 'borderless' | 'underlined'

/**
 * FormLayout 与 FormItem 共用的布局属性。
 *
 * 这里统一声明为单值形式，FormLayout 通过 Omit 后重新声明同名属性来支持响应式数组；
 * FormLayout 上的配置会通过上下文向下传递，FormItem 声明同名属性时优先生效，
 * 可以在单个字段上覆盖表单级配置。
 */
export interface IFormItemBaseProps {
  /** 类名前缀，与 antd ConfigProvider 的 prefixCls 保持一致 */
  prefixCls?: string
  /** 容器类名 */
  className?: string
  /** 容器行内样式 */
  style?: CSSProperties
  /** 语义化类名 */
  classNames?: IFormSemanticClassNames
  /** 语义化样式 */
  styles?: IFormSemanticStyles
  /** 是否在标签后显示冒号，默认为 true */
  colon?: boolean
  /** 标签超出可用宽度时是否换行 */
  labelWrap?: boolean
  /** 包裹组件超出可用宽度时是否换行 */
  wrapperWrap?: boolean
  /** 反馈信息是否占满整行，设置 inset 或 feedbackIcon 时自动开启 */
  fullness?: boolean
  /** 组件尺寸 */
  size?: 'small' | 'default' | 'large'
  /** 是否使用紧凑的内联布局 */
  inset?: boolean
  /** 是否显示边框，FormItem 默认为 true */
  bordered?: boolean
  /** 提示信息的展示形式，icon 为问号图标，text 为文本 */
  tooltipLayout?: 'icon' | 'text'
  /** 自定义提示图标 */
  tooltipIcon?: ReactNode
  /** 标签宽度，数值按像素处理，字符串可传任意 CSS 宽度值，auto 表示自适应 */
  labelWidth?: number | string
  /** 包裹组件宽度，数值按像素处理，字符串可传任意 CSS 宽度值，auto 表示自适应 */
  wrapperWidth?: number | string
  /** 布局方向 */
  layout?: 'vertical' | 'horizontal' | 'inline'
  /** 必填标记的展示方式 */
  requiredMark?: RequiredMark
  /** 控件变体形态 */
  variant?: FormVariant
  /** 标签对齐方式 */
  labelAlign?: 'left' | 'right' | 'start' | 'end'
  /** 包裹组件对齐方式 */
  wrapperAlign?: 'left' | 'right'
  /** 标签栅格配置，数字按 span 处理 */
  labelCol?: number | ColProps
  /** 包裹组件栅格配置，数字按 span 处理 */
  wrapperCol?: number | ColProps
}

export interface IFormLayoutProps extends Omit<
  IFormItemBaseProps,
  'labelAlign' | 'wrapperAlign' | 'layout' | 'labelCol' | 'wrapperCol'
> {
  /** 标签对齐方式，支持按 breakpoints 传入数组 */
  labelAlign?: IFormItemBaseProps['labelAlign'] | NonNullable<IFormItemBaseProps['labelAlign']>[]
  /** 包裹组件对齐方式，支持按 breakpoints 传入数组 */
  wrapperAlign?: IFormItemBaseProps['wrapperAlign'] | NonNullable<IFormItemBaseProps['wrapperAlign']>[]
  /** 标签占据的栅格列数，支持按 breakpoints 传入数组 */
  labelCol?: IFormItemBaseProps['labelCol'] | NonNullable<IFormItemBaseProps['labelCol']>[]
  /** 包裹组件占据的栅格列数，支持按 breakpoints 传入数组 */
  wrapperCol?: IFormItemBaseProps['wrapperCol'] | NonNullable<IFormItemBaseProps['wrapperCol']>[]
  /** 布局方向，支持按 breakpoints 传入数组 */
  layout?: IFormItemBaseProps['layout'] | NonNullable<IFormItemBaseProps['layout']>[]
  /** 表单方向，rtl 时整体镜像 */
  direction?: 'rtl' | 'ltr'
  /** 渲染容器，默认 div；Form 内部传入 form 以避免额外包裹层 */
  component?: ElementType
  /** 根元素的 submit 事件 */
  onSubmit?: FormEventHandler<HTMLElement>
  /** 是否只把部分配置（size、colon）透传给子级 */
  shallow?: boolean
  /** 反馈信息的展示形式 */
  feedbackLayout?: 'loose' | 'terse' | 'popover' | 'none'
  /** 响应式断点，数组属性按此切换取值 */
  breakpoints?: number[]
  /** 栅格间距 */
  spaceGap?: number
  /** 栅格列间距 */
  gridColumnGap?: number
  /** 栅格行间距 */
  gridRowGap?: number
}

export interface IFormLayoutContext extends Omit<
  IFormLayoutProps,
  'labelAlign' | 'wrapperAlign' | 'layout' | 'labelCol' | 'wrapperCol'
> {
  /** 标签对齐方式，响应式数组已解析为单值 */
  labelAlign?: IFormItemBaseProps['labelAlign']
  /** 包裹组件对齐方式，响应式数组已解析为单值 */
  wrapperAlign?: IFormItemBaseProps['wrapperAlign']
  /** 布局方向，响应式数组已解析为单值 */
  layout?: IFormItemBaseProps['layout']
  /** 标签占据的栅格列数，响应式数组已解析为单值 */
  labelCol?: IFormItemBaseProps['labelCol']
  /** 包裹组件占据的栅格列数，响应式数组已解析为单值 */
  wrapperCol?: IFormItemBaseProps['wrapperCol']
}

export {
  FormLayoutDeepContext,
  FormLayoutShallowContext,
  useFormDeepLayout,
  useFormLayout,
  useFormShallowLayout,
} from '../../hooks'

// shallow 模式下允许透传给子级的表单级配置，undefined 视为未设置
const SHALLOW_LAYOUT_KEYS: (keyof IFormLayoutProps)[] = [
  'size',
  'colon',
  'requiredMark',
  'variant',
  'layout',
  'labelAlign',
  'wrapperAlign',
  'labelWidth',
  'labelWrap',
  'labelCol',
  'wrapperWidth',
  'wrapperWrap',
  'wrapperCol',
  'feedbackLayout',
  'tooltipLayout',
  'tooltipIcon',
  'bordered',
  'fullness',
  'inset',
  'spaceGap',
  'gridColumnGap',
  'gridRowGap',
]

const EMPTY_SHALLOW_LAYOUT: IFormLayoutContext = {}

const pickShallowLayout = (props: IFormLayoutProps): Partial<IFormLayoutContext> => {
  const result: Partial<IFormLayoutContext> = {}
  SHALLOW_LAYOUT_KEYS.forEach(key => {
    if (props[key] !== undefined) {
      Object.assign(result, { [key]: props[key] })
    }
  })
  return result
}

export const FormLayout: FC<PropsWithChildren<IFormLayoutProps>> = ({
  shallow = true,
  children,
  prefixCls,
  className,
  style,
  component = 'div',
  onSubmit,
  ...otherProps
}) => {
  const { ref, props } = useResponsiveFormLayout(otherProps)
  const deepLayout = useFormDeepLayout()
  const parentShallowLayout = useFormShallowLayout()
  const configContext = useContext(ConfigProvider.ConfigContext)
  const direction = props.direction ?? configContext?.direction ?? 'ltr'
  const formPrefixCls = usePrefixCls('form', { prefixCls })
  const layoutPrefixCls = usePrefixCls('formvk-layout', { prefixCls })
  const layoutClassName = cls(
    layoutPrefixCls,
    {
      [`${formPrefixCls}-${props.layout ?? 'horizontal'}`]: true,
      [`${formPrefixCls}-rtl`]: direction === 'rtl',
      [`${formPrefixCls}-${props.size}`]: props.size,
    },
    className,
    props.classNames?.root
  )
  const newDeepLayout = useMemo(() => {
    const layout: IFormLayoutContext = shallow
      ? { ...deepLayout, ...pickShallowLayout(props) }
      : { ...deepLayout, ...props }
    // root 只作用于表单根节点；其余语义部位通过 deep context 下发给字段，嵌套布局逐层合并
    layout.classNames = mergeFormClassNames(deepLayout.classNames, stripFormSemanticRoot(props.classNames))
    layout.styles = mergeFormStyles(deepLayout.styles, stripFormSemanticRoot(props.styles))
    return layout
  }, [deepLayout, props, shallow])
  const shallowProps = useMemo(() => {
    if (!shallow) return undefined
    // 继承外层 shallow 配置，同级显式传入的值优先
    const nextProps = { ...parentShallowLayout, ...pickShallowLayout(props) }
    // 语义部位统一从 deep context 下发，避免同一层重复合并
    delete nextProps.classNames
    delete nextProps.styles
    return nextProps
  }, [parentShallowLayout, props, shallow])
  const renderChildren = () => {
    // 通过 antd 原生的 ConfigProvider 下发尺寸、变体与方向，控件由 useSize / useVariant 统一消费
    return (
      <ConfigProvider
        componentSize={props.size === 'default' ? undefined : props.size}
        variant={props.variant}
        direction={direction}
      >
        <FormLayoutDeepContext.Provider value={newDeepLayout}>
          <FormLayoutShallowContext.Provider value={shallowProps ?? EMPTY_SHALLOW_LAYOUT}>
            {children}
          </FormLayoutShallowContext.Provider>
        </FormLayoutDeepContext.Provider>
      </ConfigProvider>
    )
  }
  return createElement(
    component,
    {
      ref,
      className: layoutClassName,
      style: { ...style, ...props.styles?.root },
      dir: direction,
      onSubmit,
    },
    renderChildren()
  )
}
