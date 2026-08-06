<script setup>
// ============================================================
// Placeholder.vue —— 占位页
// 用于尚未开发的栏目页（生态法典/发展历程/地方实践等）
// 后续开发对应页面时，替换路由指向的实际组件即可
// ============================================================
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="placeholder-page">
    <div class="placeholder-inner container">
      <div class="placeholder-icon">
        <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
          <rect x="14" y="10" width="36" height="44" rx="3" fill="none" stroke="currentColor" stroke-width="2" />
          <line x1="22" y1="22" x2="42" y2="22" stroke="currentColor" stroke-width="2" />
          <line x1="22" y1="30" x2="42" y2="30" stroke="currentColor" stroke-width="2" />
          <line x1="22" y1="38" x2="42" y2="38" stroke="currentColor" stroke-width="2" />
          <line x1="22" y1="46" x2="34" y2="46" stroke="currentColor" stroke-width="2" />
        </svg>
      </div>
      <h1 class="placeholder-title">{{ route.meta.title }}</h1>
      <p class="placeholder-desc">该栏目正在建设中，敬请期待</p>
      <router-link to="/" class="placeholder-link">返回首页</router-link>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.placeholder-page {
  min-height: calc(100vh - #{$navbar-height});
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: $color-bg;
  padding-top: $navbar-height;
}

.placeholder-inner {
  text-align: center;
  padding: $spacing-2xl $spacing-lg;
}

.placeholder-icon {
  color: $color-primary-light;
  margin-bottom: $spacing-lg;
  display: flex;
  justify-content: center;
  opacity: 0.6;
}

.placeholder-title {
  font-size: $font-size-2xl;
  color: $color-primary;
  letter-spacing: 4px;
  margin-bottom: $spacing-md;
}

.placeholder-desc {
  font-size: $font-size-base;
  color: $color-text-light;
  margin-bottom: $spacing-xl;
  letter-spacing: 1px;
}

.placeholder-link {
  display: inline-block;
  padding: $spacing-sm $spacing-xl;
  background-color: $color-primary;
  color: $color-text-on-dark;
  border-radius: $radius-sm;
  font-size: $font-size-sm;
  transition: all $transition-base;

  &:hover {
    background-color: $color-primary-dark;
    transform: translateY(-2px);
  }
}
</style>
