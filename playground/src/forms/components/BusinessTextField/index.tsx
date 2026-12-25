import { Input } from 'antd'

export interface BusinessTextFieldProps {
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
  placeholder?: string
  maxLength?: number
}

/**
 * 业务字段范例（对应 platform forms/components 下的业务组件位）：
 * 在 antd Input 之上固化业务规则——受控 value/onChange 签名、去除首尾空白、
 * 统一字数上限。演示 playground 的运行时表单层如何扩展 @formvk/antd 物料。
 */
export function BusinessTextField({
  value,
  onChange,
  disabled,
  placeholder = '请输入',
  maxLength = 50,
}: BusinessTextFieldProps) {
  return (
    <Input
      allowClear
      showCount
      value={value}
      disabled={disabled}
      placeholder={placeholder}
      maxLength={maxLength}
      onChange={event => onChange?.(event.target.value.trimStart())}
      onBlur={event => {
        const trimmed = event.target.value.trim()
        if (trimmed !== value) onChange?.(trimmed)
      }}
    />
  )
}

export default BusinessTextField
