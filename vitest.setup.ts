import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// vitest globals 未开启时 testing-library 不会自动清理 DOM，需要显式注册
afterEach(() => {
  cleanup()
})

// jsdom 未实现 matchMedia / ResizeObserver，antd 响应式组件在挂载时会访问
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }) as unknown as MediaQueryList
}

if (!globalThis.ResizeObserver) {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver
}
