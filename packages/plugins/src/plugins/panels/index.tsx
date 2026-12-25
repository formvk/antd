import { DESIGNER_SLOTS, TextWidget, usePrefix, useText } from '@formvk/designable-react'
import type {
  IDesignerPlugin,
  IRenderCompositeHeaderActionsProps,
  IRenderCompositeNavItemProps,
  IRenderResourceSearchProps,
} from '@formvk/designable-react'
import { Icon } from '@formvk/designable-react-icons'
import { Button, Empty, Input, Space, Tooltip } from 'antd'

/**
 * 通用面板插件：补齐设计器复合面板（CompositePanel）的四个渲染槽位：
 * - composite.nav-item：左侧面板导航项（含 link 形态与折叠态 Tooltip）
 * - composite.header-actions：面板头部的固定 / 关闭操作
 * - settings.empty：属性面板未选中节点时的空状态
 * - resource.search：物料列表搜索框
 * - canvas.empty：画布空状态（与 canvas-empty 插件等价的全量版本）
 *
 * 从 designable/playground/react/src/plugins/panels.tsx 迁入，行为保持一致。
 */

const NavItem = (props: IRenderCompositeNavItemProps) => {
  const { item, active, direction, showNavTitle, onActivate } = props
  const prefix = usePrefix('composite-panel')
  const title =
    showNavTitle && item.title ? (
      <span className={`${prefix}-nav-title`}>
        <TextWidget>{item.title}</TextWidget>
      </span>
    ) : null

  if (item.shape === 'link') {
    return (
      <a href={item.href} className={`${prefix}-nav-item`}>
        {item.icon}
        {title}
      </a>
    )
  }

  const button = (
    <button
      type="button"
      className={`${prefix}-nav-item${active ? ` ${prefix}-nav-item-active` : ''}`}
      onClick={event => {
        onActivate(event)
        item.onClick?.(event)
      }}
    >
      <span className={`${prefix}-nav-icon`}>{item.icon}</span>
      {title}
    </button>
  )

  if (showNavTitle || !item.title) return button
  return (
    <Tooltip title={<TextWidget>{item.title}</TextWidget>} placement={direction === 'right' ? 'left' : 'right'}>
      {button}
    </Tooltip>
  )
}

const HeaderActions = (props: IRenderCompositeHeaderActionsProps) => {
  const t = useText()
  return (
    <Space size={0}>
      <Tooltip title={props.pinning ? t('common.collapse', 'Collapse') : t('common.more', 'More')}>
        <Button
          type="text"
          size="small"
          icon={<Icon name={props.pinning ? 'lock' : 'unlock'} size={13} />}
          onClick={props.onTogglePinning}
        />
      </Tooltip>
      <Tooltip title={t('common.close', 'Close')}>
        <Button type="text" size="small" icon={<Icon name="close" size={13} />} onClick={props.onClose} />
      </Tooltip>
    </Space>
  )
}

const SettingsEmpty = () => {
  const t = useText()
  return (
    <div style={{ padding: '48px 16px' }}>
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <span>
            {t('settings.empty', 'Select a node to configure its props')}
            <br />
            <span style={{ opacity: 0.6 }}>{t('settings.placeholder', 'Select a node to edit its props')}</span>
          </span>
        }
      />
    </div>
  )
}

const ResourceSearch = (props: IRenderResourceSearchProps) => (
  <Input
    size="small"
    allowClear
    value={props.value}
    placeholder={props.placeholder}
    prefix={<Icon name="search" size={13} />}
    onChange={event => props.onChange(event.target.value)}
  />
)

export const panelsPlugin: IDesignerPlugin = {
  name: 'formvk-designer.panels',
  setup(ctx) {
    ctx.slots.register(DESIGNER_SLOTS.compositeNavItem, { id: 'formvk-designer.nav-item', component: NavItem })
    ctx.slots.register(DESIGNER_SLOTS.compositeHeaderActions, {
      id: 'formvk-designer.header-actions',
      component: HeaderActions,
    })
    ctx.slots.register(DESIGNER_SLOTS.settingsEmpty, { id: 'formvk-designer.settings-empty', component: SettingsEmpty })
    ctx.slots.register(DESIGNER_SLOTS.resourceSearch, {
      id: 'formvk-designer.resource-search',
      component: ResourceSearch,
    })
  },
}

export default panelsPlugin
