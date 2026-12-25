import { FormLayout } from '@formvk/antd'
import { IconWidget, usePrefix, useTreeNode } from '@formvk/designable-react'
import { observer, useField } from '@formvk/react'
import type { ButtonProps } from 'antd'
import { Button } from 'antd'
import cls from 'classnames'
import React, { Fragment, useState, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'

import { useDrawerSetterStyle } from './styles'

export interface IDrawerSetterProps {
  text: React.ReactNode
  triggerProps: ButtonProps
}

export const DrawerSetter = observer<IDrawerSetterProps>(props => {
  const node = useTreeNode()
  const field = useField()
  const [visible, setVisible] = useState(false)
  const [remove, setRemove] = useState(false)
  const [root, setRoot] = useState<Element>()
  const prefix = usePrefix('drawer-setter')
  const formWrapperCls = usePrefix('settings-form-wrapper')
  const [hashId, cssVarCls] = useDrawerSetterStyle(prefix)
  useLayoutEffect(() => {
    const wrapper = document.querySelector('.' + formWrapperCls)
    if (wrapper) {
      setRoot(wrapper)
    }
  }, [node, formWrapperCls])

  const renderDrawer = () => {
    if (root && visible) {
      return createPortal(
        <div className={cls(prefix, hashId, cssVarCls, remove ? prefix + '-exit' : prefix + '-enter')}>
          <div className={cls(prefix + '-header')} onClick={handleClose}>
            <IconWidget infer="Return" size={18} />
            <span className={cls(prefix + '-header-text')}>{props.text || field.title}</span>
          </div>
          <div className={cls(prefix + '-body')}>
            <FormLayout
              colon={false}
              labelWidth={120}
              labelAlign="left"
              wrapperAlign="right"
              feedbackLayout="none"
              tooltipLayout="text"
            >
              {props.children}
            </FormLayout>
          </div>
        </div>,
        root
      )
    }
    return null
  }

  const handleOpen = () => {
    setVisible(true)
  }

  const handleClose = () => {
    setRemove(true)
    setTimeout(() => {
      setVisible(false)
      setRemove(false)
    }, 150)
  }

  return (
    <Fragment>
      <Button block onClick={handleOpen} {...props.triggerProps}>
        {props.text || field.title}
      </Button>
      {renderDrawer()}
    </Fragment>
  )
})
