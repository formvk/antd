const isHTMLElement = (node: Node): node is HTMLElement => node.nodeType === 1

type ChildNode = {
  element?: HTMLElement
  observer?: MutationObserver
  dispose?: () => void
}

/**
 * 容器子树监听：容器自身监听 childList + 自定义属性，
 * 每个直接子节点单独挂一个 MutationObserver 监听 data-grid-span 变化。
 * 移植自 @formily/grid 的 ChildListMutationObserver，纯 DOM 能力，无响应式依赖。
 */
export class ChildListMutationObserver {
  observer: MutationObserver
  callback: MutationCallback
  childList: ChildNode[] = []
  init!: MutationObserverInit
  constructor(callback: MutationCallback) {
    this.callback = callback
    this.observer = new MutationObserver(this.handler)
  }

  observeChildList(element: HTMLElement) {
    Array.from(element.children).forEach(node => {
      this.addObserver(node as HTMLElement)
    })
  }

  addObserver(element: HTMLElement) {
    const target = this.childList.find(t => t.element === element)
    if (target) {
      return
    }
    const child: ChildNode = {
      element,
      observer: new MutationObserver(this.callback),
      dispose: () => {
        if (child.observer) {
          child.observer.disconnect()
          delete child.observer
        }
        // childList 会因其他节点移除而变化，按引用查找，不能使用创建时记录的索引
        const childIndex = this.childList.indexOf(child)
        if (childIndex > -1) {
          this.childList.splice(childIndex, 1)
        }
      },
    }
    child.observer!.observe(child.element!, {
      ...this.init,
      subtree: false,
      childList: false,
      characterData: false,
      characterDataOldValue: false,
      attributeOldValue: false,
    })
    this.childList.push(child)
  }

  removeObserver(element: HTMLElement) {
    const child = this.childList.find(t => t.element === element)
    if (child) {
      child.dispose?.()
    }
  }

  handler = (mutations: MutationRecord[]) => {
    mutations.forEach(mutation => {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach(node => {
          if (isHTMLElement(node)) {
            this.addObserver(node)
          }
        })
        mutation.removedNodes.forEach(node => {
          if (isHTMLElement(node)) {
            this.removeObserver(node)
          }
        })
      }
    })
    this.callback(mutations, this.observer)
  }

  observe = (element: HTMLElement, init?: MutationObserverInit) => {
    this.init = init ?? {}
    this.observeChildList(element)
    this.observer.observe(element, {
      ...this.init,
      subtree: false,
      childList: true,
      characterData: false,
      characterDataOldValue: false,
      attributeOldValue: false,
    })
  }

  disconnect = () => {
    this.observer.disconnect()
    // 容器断开时同时释放所有子节点的 observer；dispose 会修改 childList，先复制一份再遍历
    ;[...this.childList].forEach(child => child.dispose?.())
  }
}
