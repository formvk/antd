import { connect, mapReadPretty } from '@formvk/react'
import type { ReactFC } from '@formvk/reactive-react'
import { Input, theme } from 'antd'
import type { PasswordProps } from 'antd/es/input'
import type { CSSProperties } from 'react'

import { TextInput } from '../preview-text'
import { PasswordStrength } from './PasswordStrength'

export interface IPasswordProps extends PasswordProps {
  checkStrength: boolean
}

export const Password: ReactFC<IPasswordProps> = connect((props: IPasswordProps) => {
  const { value, className, checkStrength, ...others } = props
  const { token } = theme.useToken()
  const blockStyle: CSSProperties = {
    position: 'absolute',
    zIndex: 1,
    height: 8,
    top: 0,
    background: token.colorBgContainer,
    width: 1,
    transform: 'translate(-50%, 0)',
  }
  return (
    <span className={className}>
      <Input.Password {...others} value={value} />
      {checkStrength && (
        <PasswordStrength value={String(value ?? '')}>
          {score => {
            return (
              <div
                style={{
                  background: token.colorFillSecondary,
                  marginBottom: 3,
                  position: 'relative',
                }}
              >
                <div style={{ ...blockStyle, left: '20%' }} />
                <div style={{ ...blockStyle, left: '40%' }} />
                <div style={{ ...blockStyle, left: '60%' }} />
                <div style={{ ...blockStyle, left: '80%' }} />
                <div
                  style={{
                    position: 'relative',
                    backgroundImage: `-webkit-linear-gradient(left, ${token.colorWarning}, ${token.colorWarningBorder})`,
                    transition: 'all 0.35s ease-in-out',
                    height: 8,
                    width: '100%',
                    marginTop: 5,
                    clipPath: `polygon(0 0,${score}% 0,${score}% 100%,0 100%)`,
                  }}
                />
              </div>
            )
          }}
        </PasswordStrength>
      )}
    </span>
  )
}, mapReadPretty(TextInput))
