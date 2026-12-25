import { parseExpression, parse } from '@babel/parser'
import { TextWidget, IconWidget, usePrefix, useTheme } from '@formvk/designable-react'
import type { EditorProps } from '@monaco-editor/react'
import { Editor, loader } from '@monaco-editor/react'
import { Tooltip } from 'antd'
import cls from 'classnames'
import type * as monaco from 'monaco-editor/esm/vs/editor/editor.api'
import React, { useCallback, useState, useRef, useEffect } from 'react'

import { globalThisPolyfill, uid } from '../../shared/utils'
import { initMonaco } from './config'
import { format } from './format'
import { useMonacoInputStyles } from './styles'

export type Monaco = typeof monaco
export interface MonacoInputProps extends Omit<EditorProps, 'onChange'> {
  helpLink?: string | boolean
  helpCode?: string
  helpCodeViewWidth?: number | string
  extraLib?: string
  onChange?: (value: string) => void
}

const isFileLanguage = (lang: string) => lang === 'javascript' || lang === 'typescript'
const isExpLanguage = (lang: string) => lang === 'javascript.expression' || lang === 'typescript.expression'

const InternalMonacoInput: React.FC<MonacoInputProps> = ({
  className,
  language,
  defaultLanguage,
  width,
  helpLink,
  helpCode,
  helpCodeViewWidth,
  height,
  onMount,
  onChange,
  ...props
}) => {
  const [loaded, setLoaded] = useState(false)
  const theme = useTheme()
  const currentLanguage = (language || defaultLanguage) as string
  const currentRealLanguage = /(?:javascript|typescript)/gi.test(currentLanguage) ? 'typescript' : currentLanguage
  const valueRef = useRef('')
  const validateRef = useRef(0)
  const submitRef = useRef(0)
  const declarationRef = useRef<string[]>([])
  const extraLibRef = useRef<monaco.IDisposable | undefined>(undefined)
  const monacoRef = useRef<Monaco | undefined>(undefined)
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | undefined>(undefined)
  const computedLanguageRef = useRef(currentLanguage)
  const realLanguageRef = useRef(currentRealLanguage)
  const unmountedRef = useRef(false)
  const changedRef = useRef(false)
  const uidRef = useRef(uid())
  const prefix = usePrefix('monaco-input')
  const { styles } = useMonacoInputStyles()
  const input = props.value || props.defaultValue

  useEffect(() => {
    unmountedRef.current = false
    initMonaco()
    return () => {
      if (extraLibRef.current) {
        extraLibRef.current.dispose()
      }
      unmountedRef.current = true
    }
  }, [])

  useEffect(() => {
    computedLanguageRef.current = currentLanguage
    realLanguageRef.current = currentRealLanguage
  }, [currentLanguage, currentRealLanguage])

  const updateExtraLib = useCallback(() => {
    if (extraLibRef.current) {
      extraLibRef.current.dispose()
    }
    if (!monacoRef.current || !props.extraLib) return
    extraLibRef.current = monacoRef.current.languages.typescript.typescriptDefaults.addExtraLib(
      props.extraLib,
      `${uidRef.current}.d.ts`
    )
  }, [props.extraLib])

  useEffect(() => {
    updateExtraLib()
  }, [updateExtraLib])

  const renderHelper = () => {
    const getHref = () => {
      if (typeof helpLink === 'string') return helpLink
      if (isFileLanguage(currentLanguage)) {
        return 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript'
      }
      if (isExpLanguage(currentLanguage)) {
        return 'https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators'
      }
    }
    if (helpLink === false) return null
    const href = getHref()
    return (
      href && (
        <Tooltip title={<TextWidget token="SettingComponents.MonacoInput.helpDocument" />}>
          <div className={cls(prefix + '-helper', styles.helper)}>
            <a target="_blank" href={href} rel="noreferrer">
              <IconWidget infer="Help" />
            </a>
          </div>
        </Tooltip>
      )
    )
  }

  const onMountHandler = (editor: monaco.editor.IStandaloneCodeEditor, monaco: Monaco) => {
    editorRef.current = editor
    monacoRef.current = monaco
    onMount?.(editor, monaco)
    const model = editor.getModel()
    const currentValue = editor.getValue()
    if (model) {
      ;(model as any).getDesignerLanguage = () => computedLanguageRef.current
    }
    if (currentValue) {
      format(computedLanguageRef.current, currentValue)
        .then(content => {
          editor.setValue(content)
          setLoaded(true)
        })
        .catch(() => {
          setLoaded(true)
        })
    } else {
      setLoaded(true)
    }
    if (props.extraLib) {
      updateExtraLib()
    }
    editor.onDidChangeModelContent(() => {
      onChangeHandler(editor.getValue())
    })
  }

  const submit = () => {
    clearTimeout(submitRef.current)
    submitRef.current = globalThisPolyfill.setTimeout(() => {
      onChange?.(valueRef.current)
    }, 1000)
  }

  const validate = () => {
    if (realLanguageRef.current === 'typescript') {
      globalThisPolyfill.clearTimeout(validateRef.current)
      validateRef.current = globalThisPolyfill.setTimeout(() => {
        try {
          if (valueRef.current) {
            if (isFileLanguage(computedLanguageRef.current)) {
              parse(valueRef.current, {
                sourceType: 'module',
                plugins: ['typescript', 'jsx'],
              })
            } else if (isExpLanguage(computedLanguageRef.current)) {
              parseExpression(valueRef.current, {
                plugins: ['typescript', 'jsx'],
              })
            }
          }
          if (!monacoRef.current || !editorRef.current) return
          const model = editorRef.current.getModel()
          if (model) {
            monacoRef.current.editor.setModelMarkers(model, computedLanguageRef.current, [])
          }

          declarationRef.current = editorRef.current.deltaDecorations(declarationRef.current, [
            {
              range: new monacoRef.current.Range(1, 1, 1, 1),
              options: {},
            },
          ])
          submit()
        } catch (error) {
          if (!monacoRef.current || !editorRef.current) return
          const e = error as any

          declarationRef.current = editorRef.current.deltaDecorations(declarationRef.current, [
            {
              range: new monacoRef.current.Range(e.loc.line, e.loc.column, e.loc.line, e.loc.column),
              options: {
                isWholeLine: true,
                glyphMarginClassName: 'monaco-error-highline',
              },
            },
          ])
          const model = editorRef.current.getModel()
          if (!model) return
          monacoRef.current.editor.setModelMarkers(model, computedLanguageRef.current, [
            {
              code: '1003',
              severity: 8,
              startLineNumber: e.loc.line,
              startColumn: e.loc.column,
              endLineNumber: e.loc.line,
              endColumn: e.loc.column,
              message: e.message,
            },
          ])
        }
      }, 240)
    } else {
      submit()
      if (!editorRef.current || !monacoRef.current) return
      declarationRef.current = editorRef.current.deltaDecorations(declarationRef.current, [
        {
          range: new monacoRef.current.Range(1, 1, 1, 1),
          options: {},
        },
      ])
    }
  }

  const onChangeHandler = (value: string) => {
    changedRef.current = true
    valueRef.current = value
    validate()
  }
  const renderHelpCode = () => {
    if (!helpCode) return null
    return (
      <div className={cls(prefix + '-view', styles.view)} style={{ width: helpCodeViewWidth || '50%' }}>
        <Editor
          value={helpCode}
          theme={theme === 'dark' ? 'monokai' : 'chrome-devtools'}
          defaultLanguage={currentRealLanguage}
          language={currentRealLanguage}
          options={{
            ...props.options,
            lineNumbers: 'off',
            readOnly: true,
            glyphMargin: false,
            folding: false,
            lineDecorationsWidth: 0,
            lineNumbersMinChars: 0,
            minimap: {
              enabled: false,
            },
            tabSize: 2,
            smoothScrolling: true,
            scrollbar: {
              verticalScrollbarSize: 5,
              horizontalScrollbarSize: 5,
              alwaysConsumeMouseWheel: false,
            },
          }}
          width="100%"
          height="100%"
        />
      </div>
    )
  }

  return (
    <div
      className={cls(prefix, styles.root, className, {
        loaded,
      })}
      style={{ width, height }}
    >
      {renderHelper()}
      <div className={cls(prefix + '-view', styles.view)}>
        <Editor
          {...props}
          theme={theme === 'dark' ? 'monokai' : 'chrome-devtools'}
          defaultLanguage={currentRealLanguage}
          language={currentRealLanguage}
          options={{
            glyphMargin: true,
            ...props.options,
            tabSize: 2,
            smoothScrolling: true,
            scrollbar: {
              verticalScrollbarSize: 5,
              horizontalScrollbarSize: 5,
              alwaysConsumeMouseWheel: false,
            },
          }}
          value={input}
          width="100%"
          height="100%"
          onMount={onMountHandler}
        />
      </div>
      {renderHelpCode()}
    </div>
  )
}
export const MonacoInput = Object.assign(InternalMonacoInput, {
  loader,
})
