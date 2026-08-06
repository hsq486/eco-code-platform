<script setup>
// ============================================================
// 根组件：承载路由出口与全局导航/页脚
// ============================================================
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
</script>

<template>
  <Navbar />
  <main class="app-main">
    <!-- 路由出口：页面级组件在此渲染 -->
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </main>
  <Footer />
</template>

<style lang="scss" scoped>
.app-main {
  min-height: calc(100vh - 200px);
}
</style>
