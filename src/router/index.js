// ============================================================
// 路由配置
// - 首页及各栏目页路由
// - 数字博物馆(museum)独立模块，懒加载，与主站解耦
//   后续接入 Three.js 时只需在 views/museum/ 内开发，不影响主站
// ============================================================
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/code',
    name: 'Code',
    component: () => import('@/views/Code.vue'),
    meta: { title: '生态法典' }
  },
  {
    path: '/history',
    name: 'History',
    component: () => import('@/views/History.vue'),
    meta: { title: '发展历程' }
  },
  {
    path: '/practice',
    name: 'Practice',
    component: () => import('@/views/Practice.vue'),
    meta: { title: '地方实践' }
  },
  {
    // ★ 数字博物馆：独立模块，懒加载，后续 Three.js 在此扩展
    path: '/museum',
    name: 'Museum',
    component: () => import('@/views/museum/index.vue'),
    meta: { title: '数字博物馆' }
  },
  {
    path: '/education',
    name: 'Education',
    component: () => import('@/views/Placeholder.vue'),
    meta: { title: '科普教育' }
  },
  {
    // ★ DIY生态瓶：交互工具页
    path: '/diy',
    name: 'DiyBottle',
    component: () => import('@/views/DiyBottle.vue'),
    meta: { title: 'DIY生态瓶' }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/Placeholder.vue'),
    meta: { title: '关于我们' }
  },
  {
    path: '/notice',
    name: 'Notice',
    component: () => import('@/views/Placeholder.vue'),
    meta: { title: '公告通知' }
  },
  {
    path: '/notice/:id',
    name: 'NoticeDetail',
    component: () => import('@/views/Placeholder.vue'),
    meta: { title: '公告详情' }
  }
]

const router = createRouter({
  // ★ 部署到 GitHub Pages 子路径时，必须传入 base，否则刷新/直接访问会空白
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    // 路由切换回到顶部
    return { top: 0 }
  }
})

// 动态设置页面标题
router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} - 生态法典数字传播平台`
    : '生态法典数字传播平台'
})

export default router
