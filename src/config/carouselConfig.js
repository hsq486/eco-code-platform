// ============================================================
// 首屏轮播数据配置
// 纯图片展示，无文字叠加
// 图片路径统一管理，替换图片只需修改 image 字段
// ============================================================
import { assetUrl } from '@/utils/assets'

export const carouselList = [
  {
    id: 1,
    image: assetUrl('/images/carousel/poster.svg')
  },
  {
    id: 2,
    image: assetUrl('/images/carousel/history.svg')
  },
  {
    id: 3,
    image: assetUrl('/images/carousel/practice-1.svg')
  },
  {
    id: 4,
    image: assetUrl('/images/carousel/practice-2.svg')
  }
]

// 自动播放间隔（毫秒）
export const carouselInterval = 6000
