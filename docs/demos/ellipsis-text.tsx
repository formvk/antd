import { EllipsisText } from '@formvk/antd'
import { Card } from 'antd'

const longText =
  '这是一段很长的文本，用于演示单行省略效果：当内容超出容器宽度时以省略号结尾，鼠标悬停后通过 Tooltip 展示完整内容。'

const Demo = () => (
  <div style={{ display: 'grid', gap: 16, maxWidth: 320 }}>
    <Card size="small" title="内容溢出">
      <EllipsisText>{longText}</EllipsisText>
    </Card>
    <Card size="small" title="内容未溢出">
      <EllipsisText>短文本</EllipsisText>
    </Card>
    <Card size="small" title="自定义 Tooltip 位置">
      <EllipsisText tooltipProps={{ placement: 'bottom' }}>{longText}</EllipsisText>
    </Card>
  </div>
)

export default Demo
