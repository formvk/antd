import { TextWidget, usePrefix } from '@formvk/designable-react'
import { isPlainObj, reduce } from '@formvk/shared'
import { Menu } from 'antd'
import cls from 'classnames'
import React, { useState } from 'react'

import { MonacoInput } from '../MonacoInput'
import { FieldProperties } from './properties'
import { useReactionsSetterStyles } from './styles'
export interface IFieldProperty {
  [key: string]: string
}

export interface IFieldPropertySetterProps {
  extraLib?: string
  value?: IFieldProperty
  onChange?: (value: IFieldProperty) => void
}

const template = (code?: string) => {
  if (!code) return
  return code.trim()
}

export const FieldPropertySetter: React.FC<IFieldPropertySetterProps> = props => {
  const [selectKeys, setSelectKeys] = useState(['visible'])
  const prefix = usePrefix('field-property-setter')
  const { styles } = useReactionsSetterStyles()
  const value = { ...props.value }

  const parseExpression = (expression: string) => {
    if (!expression) return ''
    return String(expression).match(/^\{\{([\s\S]*)\}\}$/)?.[1] || ''
  }

  const filterEmpty = (values: Record<string, any>) => {
    return reduce(
      values,
      (buf: Record<string, any>, fieldValue: any, key: string) => {
        if (!fieldValue || fieldValue === '{{}}') return buf
        buf[key] = fieldValue
        return buf
      },
      {} as Record<string, any>
    )
  }

  const currentProperty = FieldProperties.find(item => item.key === selectKeys[0])

  return (
    <div className={cls(prefix, styles.fieldPropertySetter)}>
      <Menu
        mode="vertical"
        style={{
          width: 200,
          height: 300,
          paddingRight: 4,
          overflowY: 'auto',
          overflowX: 'hidden',
        }}
        defaultSelectedKeys={selectKeys}
        selectedKeys={selectKeys}
        onSelect={({ selectedKeys }) => {
          setSelectKeys(selectedKeys)
        }}
      >
        {FieldProperties.map(key => {
          if (isPlainObj(key)) {
            return (
              <Menu.Item key={key.key}>
                <TextWidget token={`SettingComponents.ReactionsSetter.${key.token || key.key}`} />
              </Menu.Item>
            )
          }
          return (
            <Menu.Item key={key}>
              <TextWidget token={`SettingComponents.ReactionsSetter.${key}`} />
            </Menu.Item>
          )
        })}
      </Menu>
      <div className={cls(prefix + '-coder-wrapper', styles.coderWrapper)}>
        <div className={cls(prefix + '-coder-start', styles.coderStart)}>
          {`$self.${selectKeys[0]} = (`}
          <span
            style={{
              fontSize: 14,
              marginLeft: 10,
              color: '#888',
              fontWeight: 'normal',
            }}
          >
            {'//'} <TextWidget token="SettingComponents.ReactionsSetter.expressionValueTypeIs" /> {'`'}
            {currentProperty?.type}
            {'`'}
          </span>
        </div>
        <div className={cls(prefix + '-coder', styles.coder)}>
          <MonacoInput
            key={selectKeys[0]}
            language="javascript.expression"
            extraLib={props.extraLib}
            helpCode={template(currentProperty?.helpCode)}
            value={parseExpression(value[selectKeys[0]])}
            options={{
              lineNumbers: 'off',
              wordWrap: 'on',
              glyphMargin: false,
              folding: false,
              lineDecorationsWidth: 0,
              lineNumbersMinChars: 0,
              minimap: {
                enabled: false,
              },
            }}
            onChange={expression => {
              props.onChange?.(
                filterEmpty({
                  ...value,
                  [selectKeys[0]]: `{{${expression}}}`,
                })
              )
            }}
          />
        </div>
        <div className={cls(prefix + '-coder-end', styles.coderEnd)}>{`)`}</div>
      </div>
    </div>
  )
}
