import { f } from '../shared/schema'
import { CSSStyle } from '../shared/schema/cssStyle'
import { formLayoutFields } from '../shared/schema/formLayoutFields'

export const schema = f.Object({
  ...formLayoutFields,
  style: CSSStyle,
})()
