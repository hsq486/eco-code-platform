<script setup>
// ============================================================
// Navbar.vue —— 全局公共导航栏组件
// 功能：
//   1. 所有页面复用（在 App.vue 挂载一次）
//   2. 透明叠在首屏轮播上，滚动后变白底+阴影
//   3. 当前路由高亮（鎏金下划线）
//   4. 响应式：移动端汉堡菜单
//   5. 菜单数据来自 navConfig.js，扩展页面只需改配置
// ============================================================
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { navMenuList, siteName } from '@/config/navConfig'

const route = useRoute()

// 滚动状态：是否已滚动（用于切换透明/白底）
const scrolled = ref(false)
// 移动端菜单展开状态
const mobileMenuOpen = ref(false)

// 滚动监听处理
const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// 当前页面是否为首页（首页顶部透明，其他页默认白底）
const isHome = computed(() => route.path === '/')

// 导航栏是否使用透明样式：仅首页且未滚动时
const isTransparent = computed(() => isHome.value && !scrolled.value)

// 判断菜单项是否激活
const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

// 切换移动端菜单
const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

// 点击菜单项后关闭移动端菜单
const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<template>
  <header class="navbar" :class="{ 'is-transparent': isTransparent, 'is-scrolled': scrolled }">
    <div class="navbar-inner container">
      <!-- Logo 区域 -->
      <router-link to="/" class="navbar-logo" @click="closeMobileMenu">
        <!-- SVG Logo 图标：法典卷轴 + 绿叶 -->
        <svg class="logo-icon" viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
          <defs>
            <linearGradient id="navLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#5a9b6e" />
              <stop offset="100%" stop-color="#2d5a3d" />
            </linearGradient>
          </defs>
          <rect x="12" y="14" width="24" height="26" rx="2" fill="currentColor" />
          <rect x="14" y="16" width="20" height="22" rx="1" fill="#f8f6f0" />
          <line x1="17" y1="22" x2="31" y2="22" stroke="#c9a961" stroke-width="1.2" />
          <line x1="17" y1="26" x2="31" y2="26" stroke="#c9a961" stroke-width="1.2" />
          <line x1="17" y1="30" x2="27" y2="30" stroke="#c9a961" stroke-width="1.2" />
          <path d="M24 6 C 18 8, 16 14, 18 18 C 22 16, 26 12, 24 6 Z" fill="url(#navLeafGrad)" />
          <path d="M24 6 C 30 8, 32 14, 30 18 C 26 16, 22 12, 24 6 Z" fill="url(#navLeafGrad)" opacity="0.85" />
          <line x1="24" y1="6" x2="24" y2="20" stroke="#2d5a3d" stroke-width="0.8" />
        </svg>
        <span class="logo-text">{{ siteName }}</span>
      </router-link>

      <!-- 桌面端菜单 -->
      <nav class="navbar-menu">
        <router-link
          v-for="item in navMenuList"
          :key="item.path"
          :to="item.path"
          class="menu-item"
          :class="{ active: isActive(item.path) }"
        >
          {{ item.title }}
        </router-link>
      </nav>

      <!-- 移动端汉堡按钮 -->
      <button
        class="navbar-toggle"
        :class="{ active: mobileMenuOpen }"
        @click="toggleMobileMenu"
        aria-label="菜单"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <!-- 移动端展开菜单 -->
    <transition name="slide-down">
      <nav v-show="mobileMenuOpen" class="navbar-mobile-menu">
        <router-link
          v-for="item in navMenuList"
          :key="item.path"
          :to="item.path"
          class="mobile-menu-item"
          :class="{ active: isActive(item.path) }"
          @click="closeMobileMenu"
        >
          {{ item.title }}
        </router-link>
      </nav>
    </transition>
  </header>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: $navbar-height;
  transition: all $transition-base;
  background-color: $color-bg-white;
  box-shadow: $shadow-sm;

  // 透明状态：叠在轮播上
  &.is-transparent {
    background-color: transparent;
    box-shadow: none;

    .logo-text,
    .menu-item {
      color: $color-text-on-dark;
    }

    .logo-icon {
      color: $color-bg-white;
    }

    .menu-item:hover {
      color: $color-gold;
    }

    .menu-item.active {
      color: $color-gold;
    }
  }

  // 非首页或滚动后：白底
  &.is-scrolled {
    background-color: $color-bg-white;
    box-shadow: $shadow-md;
  }

  @include mixins.mobile-only {
    height: $navbar-height-mobile;
  }
}

.navbar-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

// ---------- Logo ----------
.navbar-logo {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  flex-shrink: 0;

  .logo-icon {
    color: $color-primary;
    transition: color $transition-base;
  }

  .logo-text {
    font-family: $font-serif;
    font-size: $font-size-lg;
    font-weight: 700;
    color: $color-primary;
    letter-spacing: 1px;
    transition: color $transition-base;
    white-space: nowrap;
  }

  @include mixins.mobile-only {
    .logo-text {
      font-size: $font-size-base;
    }
    .logo-icon {
      width: 32px;
      height: 32px;
    }
  }
}

// ---------- 桌面端菜单 ----------
.navbar-menu {
  display: flex;
  align-items: center;
  gap: $spacing-xl;

  .menu-item {
    position: relative;
    font-size: $font-size-base;
    color: $color-text;
    padding: $spacing-sm 0;
    transition: color $transition-fast;

    &::after {
      content: '';
      position: absolute;
      left: 50%;
      bottom: 0;
      width: 0;
      height: 2px;
      background-color: $color-gold;
      transition: all $transition-base;
      transform: translateX(-50%);
    }

    &:hover {
      color: $color-primary;
    }

    &:hover::after {
      width: 100%;
    }

    &.active {
      color: $color-primary;
      font-weight: 500;

      &::after {
        width: 100%;
      }
    }
  }

  // 移动端隐藏桌面菜单
  @include mixins.mobile-only {
    display: none;
  }
}

// ---------- 移动端汉堡按钮 ----------
.navbar-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 28px;
  height: 20px;
  padding: 0;

  span {
    display: block;
    width: 100%;
    height: 2px;
    background-color: currentColor;
    transition: all $transition-base;
    transform-origin: center;
  }

  &.active {
    span:nth-child(1) {
      transform: translateY(9px) rotate(45deg);
    }
    span:nth-child(2) {
      opacity: 0;
    }
    span:nth-child(3) {
      transform: translateY(-9px) rotate(-45deg);
    }
  }

  @include mixins.mobile-only {
    display: flex;
    color: $color-primary;
  }
}

// 透明状态下汉堡按钮颜色
.navbar.is-transparent .navbar-toggle {
  color: $color-text-on-dark;
}

// ---------- 移动端展开菜单 ----------
.navbar-mobile-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: $color-bg-white;
  box-shadow: $shadow-md;
  padding: $spacing-md 0;

  .mobile-menu-item {
    display: block;
    padding: $spacing-md $spacing-lg;
    color: $color-text;
    font-size: $font-size-base;
    border-left: 3px solid transparent;
    transition: all $transition-fast;

    &:hover {
      background-color: $color-bg-alt;
      color: $color-primary;
    }

    &.active {
      color: $color-primary;
      font-weight: 500;
      border-left-color: $color-gold;
      background-color: $color-bg-alt;
    }
  }
}

// 移动端菜单展开/收起动画
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all $transition-base;
  overflow: hidden;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
}

.slide-down-enter-to,
.slide-down-leave-from {
  opacity: 1;
  max-height: 500px;
}
</style>
