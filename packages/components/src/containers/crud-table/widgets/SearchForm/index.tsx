import { observer } from '@formvk/reactive-react'
import { useCallback } from 'react'

import { useTableModel, useTableScope } from '../../../../hooks'
import { SchemaForm } from '../../../form'
import type { SchemaFormProps } from '../../../form'

export type SearchFormProps = Omit<SchemaFormProps, 'form' | 'onAutoSubmit' | 'onAutoSubmitFailed'>

function SearchFormWidget(props: SearchFormProps) {
  const { scope, ...rest } = props
  const table = useTableModel()
  const expressionScope = useTableScope(scope)

  // onAutoSubmit 在表单校验通过后触发，这里直接按当前表单值加载；
  // 不要调用 table.search()，它内部会再次 form.submit，导致校验与提交生命周期重复执行
  const onAutoSubmit = useCallback(async () => {
    await table.resetSearch()
  }, [table])

  return (
    <SchemaForm
      layout="inline"
      feedbackLayout="terse"
      wrapperWidth={200}
      {...rest}
      scope={expressionScope}
      form={table.form}
      onAutoSubmit={onAutoSubmit}
    />
  )
}

export const SearchForm = observer(SearchFormWidget)
