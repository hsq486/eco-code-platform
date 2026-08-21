<script setup>
// ============================================================
// HeroCarousel.vue —— 首屏轮播组件（简洁版）
// 特性：
//   1. 淡入淡出动画（非滑动）
//   2. 自动播放（6秒）
//   3. 指示点 + 左右箭头手动切换
//   4. 纯图片展示，无文字叠加
//   5. 响应式适配
//   6. 数据来自 carouselConfig.js
// ============================================================
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { carouselList, carouselInterval } from '@/config/carouselConfig'

const currentIndex = ref(0)
const isPaused = ref(false)
let timer = null

const currentSlide = computed(() => carouselList[currentIndex.value])

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % carouselList.length
}

const prev = () => {
  currentIndex.value =
    (currentIndex.value - 1 + carouselList.length) % carouselList.length
}

const goTo = (index) => {
  currentIndex.value = index
}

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
        <img :src="slide.image" :alt="`轮播图${slide.id}`" class="slide-image" />
      </div>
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
  aspect-ratio: 1920 / 520;
  overflow: hidden;
  background-color: $color-primary-dark;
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
    opacity: 0;
    transition: opacity 0.6s ease;
  }
  
  &.active .slide-image {
    opacity: 1;
  }
}

// ---------- 切换箭头 ----------
.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 4;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.15);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all $transition-base;
  backdrop-filter: blur(4px);
  cursor: pointer;
  border: none;
  pointer-events: auto;

  &:hover {
    background-color: rgba(201, 169, 97, 0.7);
  }

  &.arrow-prev {
    left: $spacing-xl;
  }

  &.arrow-next {
    right: $spacing-xl;
  }

  @include mixins.mobile-only {
    width: 36px;
    height: 36px;

    &.arrow-prev {
      left: $spacing-sm;
    }
    &.arrow-next {
      right: $spacing-sm;
    }
  }
}

// ---------- 指示点 ----------
.carousel-dots {
  position: absolute;
  bottom: $spacing-lg;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
  display: flex;
  gap: $spacing-sm;
  pointer-events: auto;

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.6);
    transition: all $transition-base;
    cursor: pointer;
    padding: 0;

    &.active {
      width: 28px;
      border-radius: 5px;
      background-color: $color-gold;
      border-color: $color-gold;
    }

    &:hover:not(.active) {
      background-color: rgba(255, 255, 255, 0.7);
    }
  }

  @include mixins.mobile-only {
    bottom: $spacing-md;

    .dot {
      width: 8px;
      height: 8px;

      &.active {
        width: 20px;
      }
    }
  }
}
</style>
