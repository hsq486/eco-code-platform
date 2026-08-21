// ============================================================
// 静态资源路径工具
// 用于拼接 public 目录下资源的 base 前缀
// 部署到 GitHub Pages 子路径（/eco-code-platform/）时，
// 直接以 /images/... 引用的资源会被解析到根域导致 404，
// 需要拼接 import.meta.env.BASE_URL 前缀
// ============================================================

/**
 * 将 public 目录下的绝对路径拼接上 base 前缀
 * @param {string} path - 以 / 开头的路径，如 '/images/diy/01.png'
 * @returns {string} 拼接 base 后的完整路径，如 '/eco-code-platform/images/diy/01.png'
 */
export const assetUrl = (path) => {
  if (!path) return ''
  // BASE_URL 形如 '/eco-code-platform/'（末尾带 /）
  const base = import.meta.env.BASE_URL
  const cleanPath = path.replace(/^\//, '') // 移除开头的 /
  return `${base}${cleanPath}`
}
