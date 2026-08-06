<script setup>
// ============================================================
// Footer.vue —— 全局页脚组件
// 简洁版：版权信息 + 联系方式 + 页脚链接
// ============================================================
import { siteName } from '@/config/navConfig'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <!-- 联系邮箱 -->
      <p class="footer-line">
        如有问题，请联系：<a href="mailto:contact@ecolaw-platform.com">2660436743@qq.om</a>
      </p>

      <!-- 版权信息 -->
      <p class="footer-line">
        © {{ currentYear }} {{ siteName }} 版权所有
      </p>

      <!-- 备案信息 -->
      <p class="footer-line footer-sub">
        粤ICP备12345678号 &nbsp;|&nbsp; 本平台为新文科大赛参赛作品演示系统
      </p>

      <!-- 页脚链接 -->
      <div class="footer-link">
        <a href="#">隐私政策</a>
        <span class="link-divider">|</span>
        <a href="#">使用须知</a>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.site-footer {
  background-color: $color-bg-white;
  border-top: 1px solid $color-border-light;
  padding: $spacing-xl 0;
  text-align: center;

  .footer-line {
    font-size: $font-size-sm;
    color: $color-text-light;
    line-height: 2;
    letter-spacing: 0.5px;

    a {
      color: $color-primary;
      text-decoration: none;

      &:hover {
        color: $color-gold;
      }
    }
  }

  .footer-sub {
    font-size: $font-size-xs;
    color: $color-text-light;
    opacity: 0.8;
  }

  .footer-link {
    margin-top: $spacing-sm;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: $spacing-sm;

    a {
      font-size: $font-size-sm;
      color: $color-text-light;
      text-decoration: none;

      &:hover {
        color: $color-primary;
      }
    }

    .link-divider {
      color: $color-border;
      font-size: $font-size-xs;
    }
  }
}
</style>
