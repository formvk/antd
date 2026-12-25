import { isArrayField, isObjectField, isVoidField, onFieldReact } from '@formvk/core'

/**
 * 对齐 createSchemaOptions 的 defaultDecorator 逻辑：
 * 普通字段（非 void / object / array）在已有 title 且未声明 decorator 时自动补 FormItem 装饰器。
 * 设置面板字段标题由 useLocales 在运行时注入，因此在 effects 阶段统一补齐。
 */
export const useFormItem = () => {
  onFieldReact('*', (field: any) => {
    if (isVoidField(field) || isObjectField(field) || isArrayField(field)) return
    if (field.decoratorType !== undefined) return
    if (field.title === undefined) return
    field.decoratorType = 'FormItem'
  })
}
