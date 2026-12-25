import { DesignerContainer } from './containers/designer'
import { OptionsProvider } from './forms'

/**
 * 应用薄入口：顶层 playground 作为普通示例工程，
 * 页面装配全部收敛在 containers/designer/DesignerContainer。
 */
export default function App() {
  return (
    <OptionsProvider>
      <DesignerContainer />
    </OptionsProvider>
  )
}
