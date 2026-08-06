<script setup>
// ============================================================
// Notice.vue —— 公告通知组件
// 特性：
//   1. 博物馆官网风格：左侧"公告通知"标签 + 右侧滚动公告
//   2. 单条轮播滚动展示（垂直滚动）
//   3. 鼠标悬停暂停
//   4. 数据来自 noticeConfig.js，未来对接后端只改数据源
//   5. 点击项预留跳转（link 字段）
// ============================================================
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { noticeList } from '@/config/noticeConfig'

const router = useRouter()
const currentIndex = ref(0)
const isPaused = ref(false)
let timer = null

// 当前公告
const currentNotice = computed(() => noticeList[currentIndex.value])

// 自动滚动
const startAutoPlay = () => {
  stopAutoPlay()
  timer = setInterval(() => {
    if (!isPaused.value) {
      currentIndex.value = (currentIndex.value + 1) % noticeList.length
    }
  }, 4000)
}

const stopAutoPlay = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

// 点击公告项跳转
const handleClick = (notice) => {
  if (notice.link) {
    // 预留跳转：当前为占位路由，后续可跳转到详情页
    router.push(notice.link).catch(() => {})
  }
}

const handleMouseEnter = () => {
  isPaused.value = true
}

const handleMouseLeave = () => {
  isPaused.value = false
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<template>
  <section
    class="notice-bar"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div class="notice-inner container">
      <!-- 左侧"公告通知"标签 -->
      <div class="notice-label">
        <svg class="notice-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="label-text">公告通知</span>
      </div>

      <!-- 右侧公告滚动区 -->
      <div class="notice-content">
        <transition name="notice-scroll" mode="out-in">
          <div
            :key="currentIndex"
            class="notice-item"
            @click="handleClick(currentNotice)"
          >
            <span class="notice-category">[{{ currentNotice.category }}]</span>
            <span class="notice-title">{{ currentNotice.title }}</span>
            <span class="notice-date">{{ currentNotice.date }}</span>
          </div>
        </transition>
      </div>

      <!-- 更多按钮 -->
      <router-link to="/notice" class="notice-more">
        更多
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </router-link>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.notice-bar {
  background-color: $color-bg-white;
  border-bottom: 1px solid $color-border;
}

.notice-inner {
  display: flex;
  align-items: center;
  height: 56px;
  gap: $spacing-lg;

  @include mixins.mobile-only {
    height: 48px;
    gap: $spacing-md;
  }
}

// ---------- 左侧标签 ----------
.notice-label {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  flex-shrink: 0;
  padding: $spacing-xs $spacing-md;
  background-color: $color-primary;
  color: $color-text-on-dark;
  border-radius: $radius-sm;

  .notice-icon {
    color: $color-gold;
  }

  .label-text {
    font-family: $font-serif;
    font-size: $font-size-sm;
    font-weight: 700;
    letter-spacing: 2px;
    white-space: nowrap;
  }

  @include mixins.mobile-only {
    .label-text {
      font-size: $font-size-xs;
      letter-spacing: 1px;
    }
  }
}

// ---------- 公告内容区 ----------
.notice-content {
  flex: 1;
  overflow: hidden;
  position: relative;
  height: 24px;
}

.notice-item {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  font-size: $font-size-sm;

  .notice-category {
    color: $color-gold;
    font-weight: 500;
    flex-shrink: 0;
  }

  .notice-title {
    color: $color-text-regular;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: color $transition-fast;
  }

  .notice-date {
    color: $color-text-light;
    font-size: $font-size-xs;
    flex-shrink: 0;
    margin-left: auto;
  }

  &:hover .notice-title {
    color: $color-primary;
  }

  @include mixins.mobile-only {
    .notice-date {
      display: none;
    }
  }
}

// ---------- 更多按钮 ----------
.notice-more {
  display: flex;
  align-items: center;
  gap: $spacing-xs;
  flex-shrink: 0;
  font-size: $font-size-sm;
  color: $color-primary;
  transition: color $transition-fast;

  &:hover {
    color: $color-gold;
  }

  @include mixins.mobile-only {
    font-size: $font-size-xs;
  }
}

// ---------- 公告滚动动画 ----------
.notice-scroll-enter-active {
  transition: all 0.5s ease;
}

.notice-scroll-leave-active {
  transition: all 0.3s ease;
  position: absolute;
  width: 100%;
}

.notice-scroll-enter-from {
  opacity: 0;
  transform: translateY(100%);
}

.notice-scroll-leave-to {
  opacity: 0;
  transform: translateY(-100%);
}
</style>
