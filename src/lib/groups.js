export const GROUP_COLORS = {
  高通: '#3ba1ff',
  苹果: '#f0a33c',
  联发科: '#e05c5c',
  三星: '#8f7bff',
  谷歌: '#43c9b0',
  华为: '#d76ea8',
  小米: '#ff8c42',
}

export const DEFAULT_GROUP_COLOR = '#8a93a6'

export function groupColor(group) {
  return GROUP_COLORS[group] || DEFAULT_GROUP_COLOR
}
