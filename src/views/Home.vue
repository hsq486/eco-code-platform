<script setup>
// ============================================================
// Home.vue —— 首页
// 组合：首屏轮播 + 公告通知 + 功能板块
// ============================================================
import { useRouter } from 'vue-router'
import HeroCarousel from '@/components/HeroCarousel.vue'
import Notice from '@/components/Notice.vue'

const router = useRouter()

// 卡片配置：与导航栏菜单对应，点击跳转
const cards = [
  {
    path: '/code',
    title: '生态法典',
    desc: '系统介绍生态法典的立法宗旨、核心条款与法治意义',
    icon: `
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <rect x="10" y="8" width="28" height="32" rx="2" fill="none" stroke="currentColor" stroke-width="2" />
        <line x1="16" y1="18" x2="32" y2="18" stroke="currentColor" stroke-width="2" />
        <line x1="16" y1="24" x2="32" y2="24" stroke="currentColor" stroke-width="2" />
        <line x1="16" y1="30" x2="26" y2="30" stroke="currentColor" stroke-width="2" />
      </svg>
    `
  },
  {
    path: '/history',
    title: '发展历程',
    desc: '梳理生态法典从立法启动到体系完善的完整发展脉络',
    icon: `
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" stroke-width="2" />
        <polyline points="24,14 24,24 32,28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
    `
  },
  {
    path: '/practice',
    title: '地方实践',
    desc: '展示全国各地生态文明实践与三下乡法治宣传活动',
    icon: `
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <path d="M24 8 C 16 14, 12 24, 16 36 C 24 30, 32 24, 24 8 Z" fill="none" stroke="currentColor" stroke-width="2" />
        <path d="M24 8 C 32 14, 36 24, 32 36 C 24 30, 16 24, 24 8 Z" fill="none" stroke="currentColor" stroke-width="2" />
      </svg>
    `
  },
  {
    path: '/museum',
    title: '数字博物馆',
    desc: '沉浸式数字博物馆模块，后续接入 Three.js 三维展示',
    icon: `
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <rect x="6" y="14" width="36" height="24" rx="2" fill="none" stroke="currentColor" stroke-width="2" />
        <path d="M20 20l10 6-10 6z" fill="currentColor" />
      </svg>
    `
  },
  {
    path: '/education',
    title: '科普教育',
    desc: '开展生态法典普法宣传与生态文明知识普及教育',
    icon: `
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <path d="M24 10 L 12 18 L 12 30 L 24 38 L 36 30 L 36 18 Z" fill="none" stroke="currentColor" stroke-width="2" />
        <line x1="24" y1="10" x2="24" y2="22" stroke="currentColor" stroke-width="2" />
        <line x1="16" y1="22" x2="32" y2="22" stroke="currentColor" stroke-width="2" />
        <line x1="16" y1="30" x2="32" y2="30" stroke="currentColor" stroke-width="2" />
      </svg>
    `
  },
  {
    path: '/diy',
    title: 'DIY生态瓶',
    desc: '选择材料组合专属生态瓶，体验微观生态循环',
    icon: `
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <path d="M18 6 L 30 6 L 30 12 L 34 18 L 34 38 C 34 41, 32 42, 30 42 L 18 42 C 16 42, 14 41, 14 38 L 14 18 L 18 12 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
        <path d="M14 28 C 18 26, 22 30, 26 28 C 30 26, 32 30, 34 28" fill="none" stroke="currentColor" stroke-width="1.5" />
        <circle cx="20" cy="34" r="1.5" fill="currentColor" />
        <circle cx="26" cy="36" r="1.5" fill="currentColor" />
        <path d="M22 22 C 21 24, 22 26, 24 26 C 26 26, 27 24, 26 22" fill="none" stroke="currentColor" stroke-width="1.5" />
      </svg>
    `
  }
]

const handleCardClick = (path) => {
  router.push(path)
}
</script>

<template>
  <div class="home">
    <!-- 首屏轮播展示区 -->
    <HeroCarousel />

    <!-- 公告通知区域 -->
    <Notice />

    <!-- 功能板块区域：3*2 卡片布局 -->
    <section class="feature-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">平台概览</h2>
          <div class="section-subtitle">生态文明法治文化传播平台</div>
        </div>

        <!-- 功能卡片：3列2行布局 -->
        <div class="feature-cards">
          <div
            v-for="card in cards"
            :key="card.path"
            class="feature-card"
            @click="handleCardClick(card.path)"
          >
            <div class="card-icon" v-html="card.icon"></div>
            <h3 class="card-title">{{ card.title }}</h3>
            <p class="card-desc">{{ card.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.home {
  width: 100%;
}

// ---------- 功能板块区域 ----------
.feature-section {
  padding: $spacing-xl 0;
  background-color: $color-bg;
}

.section-header {
  text-align: center;
  margin-bottom: $spacing-lg;

  .section-title {
    font-size: $font-size-2xl;
    color: $color-primary;
    letter-spacing: 4px;
    position: relative;
    display: inline-block;
    padding-bottom: $spacing-sm;

    &::after {
      content: '';
      position: absolute;
      left: 50%;
      bottom: 0;
      transform: translateX(-50%);
      width: 60px;
      height: 3px;
      background-color: $color-gold;
    }
  }

  .section-subtitle {
    margin-top: $spacing-xs;
    font-size: $font-size-sm;
    color: $color-text-light;
    letter-spacing: 2px;
  }
}

// ---------- 功能卡片（3列2行） ----------
.feature-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-md;

  @include mixins.md-up {
    grid-template-columns: repeat(2, 1fr);
  }

  @include mixins.mobile-only {
    grid-template-columns: 1fr;
  }
}

.feature-card {
  background-color: $color-bg-white;
  border-radius: $radius-md;
  padding: $spacing-xl $spacing-lg;
  text-align: center;
  border: 1px solid $color-border-light;
  transition: all $transition-base;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-md;
    border-color: $color-gold;
  }

  .card-icon {
    color: $color-primary;
    margin-bottom: $spacing-md;
    display: flex;
    justify-content: center;
  }

  .card-title {
    font-size: $font-size-lg;
    color: $color-primary;
    margin-bottom: $spacing-sm;
    letter-spacing: 2px;
  }

  .card-desc {
    font-size: $font-size-sm;
    color: $color-text-light;
    line-height: 1.7;
  }
}
</style>
