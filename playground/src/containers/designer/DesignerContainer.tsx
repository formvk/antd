import { AppstoreOutlined, FormOutlined, HistoryOutlined, UnorderedListOutlined } from '@ant-design/icons'
import { minimalDesignerPlugins } from '@formvk/designable-antd-plugins'
import {
  bindGlobalRegistry,
  DataSourceSetter,
  ReactionsSetter,
  registerFormvkSettersLocales,
  registerSettingsLocales,
  SettingsForm,
  ValidatorSetter,
} from '@formvk/designable-antd-settings'
import { createDesigner } from '@formvk/designable-core'
import type { ITreeNode } from '@formvk/designable-core'
import {
  ComponentTreeWidget,
  CompositePanel,
  Designer,
  HistoryWidget,
  OutlineTreeWidget,
  ResourceListWidget,
  SettingsPanel,
  StudioPanel,
  ToolbarPanel,
  ViewPanel,
  ViewportPanel,
  Workbench,
  WorkspacePanel,
} from '@formvk/designable-react'
import { ConfigProvider, Tag, theme as antdTheme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { useState } from 'react'

import { designerComponents, designerResources } from '../../sources'
import { createStarterTree } from './defaults'
import { businessPlugins } from './plugins'
import { normalizeImportedJson, transformToTreeNode } from './transforms'
import type { IFormDesignerPayload } from './transforms'
import { JsonView } from './widgets/JsonView'
import { Preview } from './widgets/Preview'
import { toolbarPlugin } from './widgets/Toolbar'

// eslint-disable-next-line import/no-unassigned-import
import '@formvk/designable-react/style.css'
// eslint-disable-next-line import/no-unassigned-import
import '@formvk/designable-react/theme.css'
// eslint-disable-next-line import/no-unassigned-import
import './style.less'

export interface DesignerEditorProps {
  /** 初始 schema：支持 { form, schema }、裸 FormVK ISchema 或设计器树。不传则使用内置示例。 */
  initialSchema?: IFormDesignerPayload | Record<string, unknown> | ITreeNode
  /** 明暗主题，默认 light。 */
  theme?: 'light' | 'dark'
  /** 语言，默认 zh-CN。 */
  locale?: string
}

const buildInitialTree = (source: DesignerEditorProps['initialSchema']): ITreeNode => {
  if (!source) return createStarterTree()
  const normalized = normalizeImportedJson(source)
  return normalized.kind === 'tree' ? normalized.tree : transformToTreeNode(normalized.payload)
}

const designerLocales = {
  'zh-CN': {
    sources: {
      inputs: '输入组件',
      layouts: '布局组件',
      arrays: '数组组件',
      displays: '展示组件',
      others: '其他组件',
    },
  },
  'en-US': {
    sources: {
      inputs: 'Inputs',
      layouts: 'Layouts',
      arrays: 'Arrays',
      displays: 'Displays',
      others: 'Others',
    },
  },
}

/**
 * FormVK + Ant Design 表单设计器。
 * 开箱包含：物料拖拽、选中/复制/删除、撤销重做、大纲、历史、
 * antd 属性面板、FormVK Schema 双向转换、JSON 编辑与真实表单预览。
 */
export const DesignerContainer = ({ initialSchema, theme = 'light', locale = 'zh-CN' }: DesignerEditorProps) => {
  const [engine] = useState(() => {
    const designer = createDesigner({
      rootComponentName: 'Form',
      defaultComponentTree: buildInitialTree(initialSchema),
      locales: designerLocales,
    })
    // 注册通用设置控件与 FormVK 三类 Setter 文案；物料文案由各组件 Behavior 的 designerLocales 提供。
    registerSettingsLocales(designer.registry)
    registerFormvkSettersLocales(designer.registry)
    // Setter 包内脱离 Engine 使用的 GlobalRegistry fallback 也绑定到真实 registry。
    bindGlobalRegistry(designer.registry)
    return designer
  })

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 6,
          fontSize: 13,
        },
      }}
    >
      <div className="df-designer-host">
        <Designer
          engine={engine}
          theme={theme}
          locale={locale}
          // designable-react@0.1 的 TextWidget 只读 ConfigProvider 内部 I18n，
          // 不会自动消费 engine.registry；把注册合并后的同一份语言包注入即可让
          // Setter/样式控件内的 TextWidget token 正确翻译。
          messages={engine.registry.i18n.locales}
          position="absolute"
          plugins={[toolbarPlugin, ...businessPlugins, ...minimalDesignerPlugins]}
        >
          <Workbench>
            <StudioPanel
              logo={
                <span className="df-logo">
                  <span className="df-logo-mark">
                    <FormOutlined />
                  </span>
                  <span className="df-logo-text">
                    FormVK <span>表单设计器</span>
                  </span>
                </span>
              }
              actions={<Tag color="blue">@formvk/antd</Tag>}
            >
              <CompositePanel>
                <CompositePanel.Item title="组件物料" icon={<AppstoreOutlined />}>
                  <ResourceListWidget sources={[designerResources]} />
                </CompositePanel.Item>
                <CompositePanel.Item title="大纲树" icon={<UnorderedListOutlined />}>
                  <OutlineTreeWidget />
                </CompositePanel.Item>
                <CompositePanel.Item title="历史记录" icon={<HistoryOutlined />}>
                  <HistoryWidget />
                </CompositePanel.Item>
              </CompositePanel>

              <WorkspacePanel>
                <ToolbarPanel />
                <WorkspacePanel.Item flexable>
                  <ViewportPanel>
                    <ViewPanel type="DESIGNABLE">
                      {() => <ComponentTreeWidget components={designerComponents} />}
                    </ViewPanel>
                    <ViewPanel type="PREVIEW">{tree => <Preview tree={tree} />}</ViewPanel>
                    <ViewPanel type="JSONTREE">
                      {(tree, onChange) => <JsonView tree={tree} onChange={onChange} />}
                    </ViewPanel>
                  </ViewportPanel>
                </WorkspacePanel.Item>
              </WorkspacePanel>

              <SettingsPanel title="属性设置">
                <SettingsForm
                  components={{
                    DataSourceSetter,
                    ValidatorSetter,
                    ReactionsSetter,
                  }}
                />
              </SettingsPanel>
            </StudioPanel>
          </Workbench>
        </Designer>
      </div>
    </ConfigProvider>
  )
}
