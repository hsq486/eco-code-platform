// ============================================================
// 首屏轮播数据配置
// 共4张：1张主题海报 + 1张发展历程 + 2张三下乡实践照片
// 图片路径统一管理，后续替换占位图只需改 image 字段
// ============================================================

export const carouselList = [
  {
    id: 1,
    type: 'poster', // 主题海报（显示主标题+副标题）
    image: '/images/carousel/poster.svg',
    title: '生态法典数字传播平台',
    subtitle: '传播生态文明法治文化 · 守护绿水青山法治根基',
    align: 'center' // 文字对齐方式
  },
  {
    id: 2,
    type: 'history', // 发展历程
    image: '/images/carousel/history.svg',
    title: '生态法典发展历程',
    subtitle: '',
    align: 'left'
  },
  {
    id: 3,
    type: 'practice', // 三下乡实践照片 1
    image: '/images/carousel/practice-1.svg',
    title: '生态文明实践展示',
    subtitle: '三下乡 · 法治宣传进乡村',
    align: 'left'
  },
  {
    id: 4,
    type: 'practice', // 三下乡实践照片 2
    image: '/images/carousel/practice-2.svg',
    title: '生态文明实践展示',
    subtitle: '三下乡 · 生态调研在行动',
    align: 'left'
  }
]

// 自动播放间隔（毫秒）
export const carouselInterval = 6000
