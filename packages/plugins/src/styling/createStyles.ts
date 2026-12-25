import { useStyleRegister } from '@ant-design/cssinjs'
import type { CSSObject } from '@ant-design/cssinjs'
import { theme } from 'antd'
import { useId, useMemo } from 'react'

/**
 * plugins 包轻量 createStyles：基于 antd v6 同款 cssinjs 引擎与 Design Token。
 * 与 @formvk/designable-antd-settings 内的实现保持一致，包之间互不依赖。
 * 样式随插件模块按需加载、随组件挂载注册，支持 tree-shaking。
 */

export type StylesMap = Record<string, CSSObject>

export interface CreateStylesContext<P> {
  token: ReturnType<typeof theme.useToken>['token']
  props?: P
}

export type StylesFactory<P, S extends StylesMap> = (context: CreateStylesContext<P>) => S

export interface UseStylesReturn<S extends StylesMap> {
  styles: { [K in keyof S]: string }
  hashId: string
  token: ReturnType<typeof theme.useToken>['token']
}

/*#__NO_SIDE_EFFECTS__*/
export function createStyles<P = void, S extends StylesMap = StylesMap>(factory: StylesFactory<P, S>) {
  const scope = `vkp-${Math.random().toString(36).slice(2, 10)}`

  return function useStyles(props?: P): UseStylesReturn<S> {
    const { theme: cssTheme, token } = theme.useToken()
    const reactId = useId()
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(-8)
    const instanceClass = `${scope}-${reactId}`

    const styleDefinitions = useMemo(
      () => factory({ token, props }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [token, props]
    )

    const cssObject = useMemo<StylesMap>(() => {
      const result: StylesMap = {}
      for (const key of Object.keys(styleDefinitions)) {
        result[`.${instanceClass}-${key}`] = styleDefinitions[key]
      }
      return result
    }, [styleDefinitions, instanceClass])

    useStyleRegister(
      {
        theme: cssTheme,
        token,
        // 类名已自带唯一 instanceClass scope；cssinjs 会把 hashId 注入选择器，
        // 若再拼接 antd hashId 会生成无法命中 DOM 的复合选择器。
        hashId: '',
        path: ['designable-antd-plugins', scope, reactId],
      },
      () => cssObject
    )

    const styles = useMemo(() => {
      const classMap: Record<string, string> = {}
      for (const key of Object.keys(styleDefinitions)) {
        classMap[key] = `${instanceClass}-${key}`
      }
      return classMap as { [K in keyof S]: string }
    }, [styleDefinitions, instanceClass])

    return { styles, hashId: instanceClass, token }
  }
}
