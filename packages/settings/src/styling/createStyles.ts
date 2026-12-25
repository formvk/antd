import { useStyleRegister } from '@ant-design/cssinjs'
import type { CSSObject } from '@ant-design/cssinjs'
import { theme } from 'antd'
import { useId, useMemo } from 'react'

/**
 * settings 包统一样式方案：基于 antd v6 同款 cssinjs 引擎（@ant-design/cssinjs）
 * 与 antd Design Token 的轻量 createStyles。
 *
 * 用法：
 * ```tsx
 * const useStyles = createStyles(({ token }) => ({
 *   root: { color: token.colorText, padding: token.paddingSM },
 * }))
 * const { styles } = useStyles()
 * <div className={styles.root} />
 * ```
 *
 * 与 antd-style 的差异：本实现不引入额外依赖，类名自带唯一 scope，
 * 样式在组件挂载时注册、卸载后由 cssinjs 缓存管理。
 */

export type StylesMap = Record<string, CSSObject>

export interface CreateStylesContext<P> {
  token: ReturnType<typeof theme.useToken>['token']
  props?: P
}

export type StylesFactory<P, S extends StylesMap> = (context: CreateStylesContext<P>) => S

export interface UseStylesReturn<S extends StylesMap> {
  styles: { [K in keyof S]: string }
  /** 本次 hook 实例的唯一 scope 类名（同时作为 cssinjs hashId 的一部分） */
  hashId: string
  token: ReturnType<typeof theme.useToken>['token']
}

/*#__NO_SIDE_EFFECTS__*/
export function createStyles<P = void, S extends StylesMap = StylesMap>(factory: StylesFactory<P, S>) {
  // 每个 createStyles 定义分配一个稳定 scope；每次 useStyles 调用再追加实例 id。
  const scope = `vks-${Math.random().toString(36).slice(2, 10)}`

  return function useStyles(props?: P): UseStylesReturn<S> {
    const { theme: cssTheme, token } = theme.useToken()
    const reactId = useId()
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(-8)
    const instanceClass = `${scope}-${reactId}`

    const styleDefinitions = useMemo(
      () => factory({ token, props }),
      // props 多为静态样式入参；token 变化（主题切换）时必须重算。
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
        path: ['designable-antd-settings', scope, reactId],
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
