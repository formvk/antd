import { useEffect, useState } from 'react'

export function useOverflow<Container extends HTMLElement, Content extends HTMLElement>() {
  const [overflow, setOverflow] = useState(false)
  // 用 state 保存节点：节点重建（如 labelCol 使包裹元素在 Col / div 间切换）时能自动重新观察
  const [container, setContainer] = useState<Container | null>(null)
  const [content, setContent] = useState<Content | null>(null)

  useEffect(() => {
    if (!container) return

    const measure = () => {
      const { scrollWidth, clientWidth } = container
      // 用容器的滚动宽度判断是否被省略号裁剪，避免内容与容器浮点宽度差导致的误判
      if (clientWidth) {
        setOverflow(scrollWidth > clientWidth)
      }
    }

    // 监听容器与内容尺寸变化：labelWidth / 窗口尺寸 / 文案与字体变化都会触发重测
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    if (content) observer.observe(content)
    measure()

    return () => observer.disconnect()
  }, [container, content])

  return {
    overflow,
    containerRef: setContainer,
    contentRef: setContent,
  }
}
