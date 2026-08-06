<script setup>
// ============================================================
// 数字博物馆 —— Three.js 预留模块
// ============================================================
// 架构说明：
//   1. 本模块独立于主站页面，与主站 Vue 组件解耦
//   2. 后续接入 Three.js 时：
//      - 安装 three 依赖：npm install three
//      - 在本文件内创建 Three.js 场景
//      - 资源/逻辑建议拆分到 views/museum/ 子目录
//      - 通过路由懒加载按需引入，不影响主站首屏性能
//   3. 主站（首页等）不引入 three 依赖，保持轻量
// ============================================================
</script>

<template>
  <div class="museum-page">
    <div class="museum-inner container">
      <div class="museum-badge">即将上线</div>
      <h1 class="museum-title">生态法典数字博物馆</h1>
      <div class="museum-divider"></div>
      <p class="museum-desc">
        沉浸式三维数字博物馆正在建设中
      </p>
      <p class="museum-subdesc">
        将基于 Three.js 打造沉浸式生态法治文化体验空间
      </p>

      <!-- Three.js 渲染容器预留 -->
      <div class="museum-canvas-placeholder">
        <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
          <path d="M40 8 L 68 24 L 68 56 L 40 72 L 12 56 L 12 24 Z" fill="none" stroke="currentColor" stroke-width="2" />
          <path d="M40 8 L 40 40 L 12 24 M 40 40 L 68 24 M 40 40 L 40 72" fill="none" stroke="currentColor" stroke-width="2" opacity="0.6" />
        </svg>
        <p class="canvas-text">3D 场景渲染区</p>
      </div>

      <router-link to="/" class="museum-back">返回首页</router-link>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.museum-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 100%);
  padding: $spacing-2xl $spacing-lg;
}

.museum-inner {
  text-align: center;
  color: $color-text-on-dark;
}

.museum-badge {
  display: inline-block;
  padding: $spacing-xs $spacing-md;
  background-color: $color-gold;
  color: $color-primary-dark;
  font-size: $font-size-xs;
  font-weight: 700;
  border-radius: $radius-sm;
  letter-spacing: 2px;
  margin-bottom: $spacing-lg;
}

.museum-title {
  font-size: $font-size-3xl;
  color: $color-text-on-dark;
  letter-spacing: 6px;
  margin-bottom: $spacing-md;

  @include mixins.mobile-only {
    font-size: $font-size-2xl;
    letter-spacing: 3px;
  }
}

.museum-divider {
  width: 80px;
  height: 3px;
  background-color: $color-gold;
  margin: 0 auto $spacing-lg;
}

.museum-desc {
  font-size: $font-size-lg;
  color: $color-text-on-dark;
  margin-bottom: $spacing-sm;
  letter-spacing: 2px;
}

.museum-subdesc {
  font-size: $font-size-sm;
  color: $color-gold;
  margin-bottom: $spacing-2xl;
  letter-spacing: 1px;
}

// Three.js 画布占位区
.museum-canvas-placeholder {
  width: 100%;
  max-width: 480px;
  margin: 0 auto $spacing-2xl;
  padding: $spacing-2xl;
  border: 2px dashed rgba(201, 169, 97, 0.5);
  border-radius: $radius-lg;
  color: $color-gold;
  opacity: 0.7;

  .canvas-text {
    margin-top: $spacing-md;
    font-size: $font-size-sm;
    letter-spacing: 2px;
  }
}

.museum-back {
  display: inline-block;
  padding: $spacing-sm $spacing-xl;
  border: 1px solid $color-gold;
  color: $color-gold;
  border-radius: $radius-sm;
  font-size: $font-size-sm;
  letter-spacing: 2px;
  transition: all $transition-base;

  &:hover {
    background-color: $color-gold;
    color: $color-primary-dark;
  }
}
</style>
