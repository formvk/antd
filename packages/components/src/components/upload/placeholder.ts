// 文件占位图标使用内联 SVG，避免依赖外链图片导致离线环境不可用
const createFileIcon = (label: string, color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><rect x="6" y="2" width="28" height="36" rx="4" fill="${color}"/><text x="20" y="25" font-family="Arial, sans-serif" font-size="10" font-weight="600" fill="#fff" text-anchor="middle">${label}</text></svg>`
  )}`

export const UPLOAD_PLACEHOLDER = [
  {
    ext: /\.docx$/i,
    icon: createFileIcon('DOC', '#2b579a'),
  },
  {
    ext: /\.pptx$/i,
    icon: createFileIcon('PPT', '#d24726'),
  },
  {
    ext: /\.jpe?g$/i,
    icon: createFileIcon('JPG', '#1a936f'),
  },
  {
    ext: /\.pdf$/i,
    icon: createFileIcon('PDF', '#d93025'),
  },
  {
    ext: /\.png$/i,
    icon: createFileIcon('PNG', '#1a936f'),
  },
  {
    ext: /\.eps$/i,
    icon: createFileIcon('EPS', '#6b4fa0'),
  },
  {
    ext: /\.ai$/i,
    icon: createFileIcon('AI', '#ff9a00'),
  },
  {
    ext: /\.gif$/i,
    icon: createFileIcon('GIF', '#1a936f'),
  },
  {
    ext: /\.svg$/i,
    icon: createFileIcon('SVG', '#ffb300'),
  },
  {
    ext: /\.xlsx?$/i,
    icon: createFileIcon('XLS', '#217346'),
  },
  {
    ext: /\.psd?$/i,
    icon: createFileIcon('PSD', '#001e36'),
  },
  {
    ext: /\.(wav|aif|aiff|au|mp1|mp2|mp3|ra|rm|ram|mid|rmi)$/i,
    icon: createFileIcon('AUD', '#8e44ad'),
  },
  {
    ext: /\.(avi|wmv|mpg|mpeg|vob|dat|3gp|mp4|mkv|rm|rmvb|mov|flv)/i,
    icon: createFileIcon('VID', '#c0392b'),
  },
  {
    ext: /\.(zip|rar|arj|z|gz|iso|jar|ace|tar|uue|dmg|pkg|lzh|cab)$/i,
    icon: createFileIcon('ZIP', '#7f8c8d'),
  },
  {
    ext: /\.[^.]+/i,
    icon: createFileIcon('FILE', '#95a5a6'),
  },
]
