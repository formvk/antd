import { createRoot } from 'react-dom/client'

import App from './App'

// 全局样式：基础重置 + 设计器布局
// eslint-disable-next-line import/no-unassigned-import
import './styles/global.css'

const container = document.getElementById('root')

if (!container) {
  throw new Error('Root container #root not found')
}

// 注意：不要包 React.StrictMode。@formvk/core@1.2.0-beta.20 的 Form 在
// effect cleanup 中执行 heart.clear()/disposers 释放，StrictMode 开发态
// “卸载-重挂载”会在首次挂载后永久清空 settings 表单的 onFieldReact 等
// effects，因此这里不包 StrictMode。
createRoot(container).render(<App />)
