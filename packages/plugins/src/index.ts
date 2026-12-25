/**
 * @formvk/designable-antd-plugins 入口 barrel。
 * ESM 产物配合 package.json 的 sideEffects:false，消费方按命名导出引入时未使用的插件会被 tree-shake。
 */
export { auxToolsPlugin } from './plugins/aux-tools'
export { canvasEmptyPlugin } from './plugins/canvas-empty'
export { panelsPlugin } from './plugins/panels'
export { screenToolsPlugin } from './plugins/screen-tools'
export { viewToolsPlugin } from './plugins/view-tools'
export { antdDesignerPlugins, default as fullPreset } from './presets/full'
export { minimalDesignerPlugins, default as minimalPreset } from './presets/minimal'
export type { IDesignerPlugin } from '@formvk/designable-react'
