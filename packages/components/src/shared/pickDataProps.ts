export const pickDataProps = (props: Record<string, any> = {}) => {
  const results: Record<string, any> = {}

  for (const key in props) {
    if (key.startsWith('data-')) {
      results[key] = props[key]
    }
  }

  return results
}
