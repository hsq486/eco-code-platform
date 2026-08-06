<script setup>
// ============================================================
// HeroCarousel.vue —— 首屏轮播组件
// 特性：
//   1. 淡入淡出动画（非滑动）
//   2. 自动播放（6秒）
//   3. 指示点 + 左右箭头手动切换
//   4. 第一张显示主标题副标题，其余仅简短标题
//   5. 1920×900 比例，响应式适配
//   6. 数据来自 carouselConfig.js
// ============================================================
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { carouselList, carouselInterval } from '@/config/carouselConfig'

const currentIndex = ref(0)
const isPaused = ref(false)
let timer = null

// 当前轮播项
const currentSlide = computed(() => carouselList[currentIndex.value])

// 下一张
const next = () => {
  currentIndex.value = (currentIndex.value + 1) % carouselList.length
}

// 上一张
const prev = () => {
  currentIndex.value =
    (currentIndex.value - 1 + carouselList.length) % carouselList.length
}

// 跳转到指定项
const goTo = (index) => {
  currentIndex.value = index
}

// 自动播放控制
const startAutoPlay = () => {
  stopAutoPlay()
  timer = setInterval(() => {
    if (!isPaused.value) next()
  }, carouselInterval)
}

const stopAutoPlay = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

// 鼠标悬停暂停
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
    class="hero-carousel"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <!-- 轮播图片层（淡入淡出） -->
    <div class="carousel-track">
      <div
        v-for="(slide, index) in carouselList"
        :key="slide.id"
        class="carousel-slide"
        :class="{ active: index === currentIndex }"
      >
        <img :src="slide.image" :alt="slide.title" class="slide-image" />
        <!-- 遮罩层：增强文字可读性 -->
        <div class="slide-mask"></div>
      </div>
    </div>

    <!-- 文字内容层 -->
    <div class="carousel-content container">
      <transition name="fade-up" mode="out-in">
        <div
          :key="currentIndex"
          class="content-wrap"
          :class="`align-${currentSlide.align}`"
        >
          <!-- 主题海报：显示主标题 + 副标题 -->
          <template v-if="currentSlide.type === 'poster'">
            <h1 class="poster-title">{{ currentSlide.title }}</h1>
            <div class="poster-divider"></div>
            <p class="poster-subtitle">{{ currentSlide.subtitle }}</p>
          </template>

          <!-- 其他轮播：仅简短标题 -->
          <template v-else>
            <h2 class="slide-title">{{ currentSlide.title }}</h2>
            <p v-if="currentSlide.subtitle" class="slide-subtitle">
              {{ currentSlide.subtitle }}
            </p>
          </template>
        </div>
      </transition>
    </div>

    <!-- 左右切换箭头 -->
    <button class="carousel-arrow arrow-prev" @click="prev" aria-label="上一张">
      <svg viewBox="0 0 24 24" width="28" height="28">
        <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
    <button class="carousel-arrow arrow-next" @click="next" aria-label="下一张">
      <svg viewBox="0 0 24 24" width="28" height="28">
        <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <!-- 指示点 -->
    <div class="carousel-dots">
      <button
        v-for="(slide, index) in carouselList"
        :key="slide.id"
        class="dot"
        :class="{ active: index === currentIndex }"
        @click="goTo(index)"
        :aria-label="`第${index + 1}张`"
      ></button>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.hero-carousel {
  position: relative;
  width: 100%;
  // 1920×520 比例：固定高度，响应式适配
  height: 520px;
  overflow: hidden;
  background-color: $color-primary-dark;

  @include mixins.mobile-only {
    height: 320px;
  }
}

// ---------- 轮播图片层 ----------
.carousel-track {
  position: absolute;
  inset: 0;
}

.carousel-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 1s ease-in-out;
  z-index: 1;

  &.active {
    opacity: 1;
    z-index: 2;
  }

  .slide-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  .slide-mask {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgba(26, 60, 46, 0.3) 0%,
      rgba(26, 60, 46, 0.1) 40%,
      rgba(26, 60, 46, 0.5) 100%
    );
  }
}

// ---------- 文字内容层 ----------
.carousel-content {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  pointer-events: none;
}

.content-wrap {
  width: 100%;
  text-align: center;

  &.align-left {
    text-align: left;
  }

  &.align-center {
    text-align: center;
  }
}

// 主题海报标题
.poster-title {
  font-family: $font-serif;
  font-size: $font-size-4xl;
  font-weight: 900;
  color: $color-text-on-dark;
  letter-spacing: 6px;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.4);
  margin-bottom: $spacing-lg;

  @include mixins.md-up {
    font-size: 56px;
  }

  @include mixins.mobile-only {
    font-size: $font-size-2xl;
    letter-spacing: 3px;
  }
}

.poster-divider {
  width: 80px;
  height: 3px;
  background-color: $color-gold;
  margin: 0 auto $spacing-lg;

  .align-left & {
    margin-left: 0;
  }
}

.poster-subtitle {
  font-family: $font-sans;
  font-size: $font-size-lg;
  color: $color-gold;
  letter-spacing: 2px;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.4);

  @include mixins.mobile-only {
    font-size: $font-size-sm;
    letter-spacing: 1px;
  }
}

// 普通轮播标题
.slide-title {
  font-family: $font-serif;
  font-size: $font-size-3xl;
  font-weight: 700;
  color: $color-text-on-dark;
  letter-spacing: 4px;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
  margin-bottom: $spacing-sm;

  @include mixins.mobile-only {
    font-size: $font-size-xl;
    letter-spacing: 2px;
  }
}

.slide-subtitle {
  font-family: $font-sans;
  font-size: $font-size-base;
  color: $color-text-on-dark;
  opacity: 0.85;
  letter-spacing: 1px;
}

// ---------- 切换箭头 ----------
.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 4;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: rgba(248, 246, 240, 0.15);
  color: $color-text-on-dark;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all $transition-base;
  backdrop-filter: blur(4px);
  pointer-events: auto;

  &:hover {
    background-color: rgba(201, 169, 97, 0.6);
  }

  &.arrow-prev {
    left: $spacing-xl;
  }

  &.arrow-next {
    right: $spacing-xl;
  }

  @include mixins.mobile-only {
    width: 40px;
    height: 40px;

    &.arrow-prev {
      left: $spacing-md;
    }
    &.arrow-next {
      right: $spacing-md;
    }
  }
}

// ---------- 指示点 ----------
.carousel-dots {
  position: absolute;
  bottom: $spacing-xl;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
  display: flex;
  gap: $spacing-md;
  pointer-events: auto;

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: rgba(248, 246, 240, 0.4);
    border: 1px solid rgba(248, 246, 240, 0.6);
    transition: all $transition-base;

    &.active {
      width: 32px;
      border-radius: 6px;
      background-color: $color-gold;
      border-color: $color-gold;
    }

    &:hover:not(.active) {
      background-color: rgba(248, 246, 240, 0.7);
    }
  }

  @include mixins.mobile-only {
    bottom: $spacing-lg;

    .dot {
      width: 8px;
      height: 8px;

      &.active {
        width: 24px;
      }
    }
  }
}

// ---------- 文字淡入上移动画 ----------
.fade-up-enter-active {
  transition: all 0.8s ease;
}

.fade-up-leave-active {
  transition: all 0.4s ease;
  position: absolute;
  width: 100%;
}

.fade-up-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.fade-up-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
