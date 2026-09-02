<script setup>
// ============================================================
// About.vue —— 关于我们页面
// 内容：Banner（含成果数据条）
//       ① 项目介绍（引言 + 一核两翼三维四进五模块结构图）
//       ② 所获荣誉（证书装裱式荣誉墙，点击放大预览）
//       ③ 特色优势（三大创新卡片）
//       ④ 相关报道（媒体标签墙 + 报道截图 + 原文链接）
// ============================================================
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { assetUrl } from '@/utils/assets'
import {
  projectIntro,
  projectDesign,
  honorWall,
  advantages,
  mediaReports,
} from '@/config/aboutConfig'

// ---------- Banner 成果数据条（数字随配置联动） ----------
const bannerStats = computed(() => {
  const find = (id) => honorWall.groups.find((g) => g.id === id)
  return [
    { num: find('pioneer').items.length, suffix: '项', label: '国家级立项' },
    { num: find('papers').items.length, suffix: '篇', label: '学术论文' },
    { num: find('praises').items.length, suffix: '封', label: '表扬信' },
    { num: mediaReports.outlets.length, suffix: '家', label: '主流媒体报道' },
  ]
})

// ---------- 项目介绍引言：高亮三种"触达" ----------
const introHtml = projectIntro.intro
  .replace(/认知触达/g, '<span class="hl">认知触达</span>')
  .replace(/交互触达/g, '<span class="hl">交互触达</span>')
  .replace(/感官触达/g, '<span class="hl">感官触达</span>')

// ---------- 图片放大预览 ----------
const preview = ref(null) // { img, title, sub }
const openPreview = (img, title, sub = '') => {
  preview.value = { img, title, sub }
}
const closePreview = () => {
  preview.value = null
}

// ---------- 滚动渐入 ----------
let revealObserver = null
onMounted(() => {
  const els = document.querySelectorAll('.about-page .reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'))
    return
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          revealObserver.unobserve(e.target)
        }
      })
    },
    { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
  )
  els.forEach((el) => revealObserver.observe(el))
})
onUnmounted(() => {
  revealObserver?.disconnect()
})

// ---------- 荣誉图标 ----------
const honorIcon = (name) => {
  const icons = {
    flag: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3 V21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6 4 H18 L15.5 8 L18 12 H6 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    paper: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3 H15 L19 7 V20 H6 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15 3 V7 H19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 12 H16 M9 15 H14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    letter: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 7 L12 13 L21 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  }
  return icons[name] || ''
}

// ---------- 特色优势图标 ----------
const advIcon = (name) => {
  const icons = {
    method: '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><rect x="3" y="4" width="12" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="13" y="8" width="8" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6.5 8.5 H11.5 M6.5 11.5 H11.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    subject: '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><circle cx="8" cy="8" r="4.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="16" r="4.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11.2 11.2 L12.8 12.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    research: '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M4 20 V10 M10 20 V4 M16 20 V13 M21 20 H3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  }
  return icons[name] || ''
}
</script>

<template>
  <div class="about-page">
    <!-- ========== 页面顶部 Banner ========== -->
    <section class="page-banner">
      <div class="banner-bg" aria-hidden="true">
        <div class="ornament ornament-top-left">
          <svg viewBox="0 0 200 200" width="180" height="180">
            <path d="M0 0 C 60 20, 80 80, 40 140 C 20 160, 0 180, 0 180 Z" fill="#c9a961" opacity="0.12" />
            <path d="M0 0 C 100 30, 130 100, 70 180 C 50 190, 30 200, 10 200 C 50 160, 60 100, 20 50 C 10 30, 0 10, 0 0 Z" fill="#5a9b6e" opacity="0.15" />
          </svg>
        </div>
        <div class="ornament ornament-bottom-right">
          <svg viewBox="0 0 200 200" width="200" height="200">
            <path d="M200 200 C 140 180, 120 120, 160 60 C 180 40, 200 20, 200 20 Z" fill="#c9a961" opacity="0.1" />
            <path d="M200 200 C 100 170, 70 100, 130 20 C 150 10, 170 0, 190 0 C 150 40, 140 100, 180 150 C 190 170, 200 190, 200 200 Z" fill="#5a9b6e" opacity="0.12" />
          </svg>
        </div>
      </div>

      <div class="banner-content">
        <nav class="breadcrumb">
          <router-link to="/" class="breadcrumb-link">首页</router-link>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">关于我们</span>
        </nav>
        <h1 class="banner-title">关于我们</h1>
        <p class="banner-en">ABOUT US</p>
        <div class="banner-divider">
          <span class="divider-line"></span>
          <span class="divider-dot"></span>
          <span class="divider-line"></span>
        </div>
        <p class="banner-sub">以法典为核心 · 以数字为翼 · 以实践为基</p>
      </div>

      <!-- 成果数据条 -->
      <div class="banner-stats">
        <div class="banner-stats-inner container">
          <div v-for="(s, i) in bannerStats" :key="i" class="stat">
            <span class="stat-num">{{ s.num }}<span class="stat-suffix">{{ s.suffix }}</span></span>
            <span class="stat-label">{{ s.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== ① 项目介绍 ========== -->
    <section class="about-section about-section--first">
      <div class="container">
        <header class="section-header reveal">
          <span class="section-chapter">01</span>
          <h2 class="section-title">{{ projectIntro.title }}</h2>
          <p class="section-en">{{ projectIntro.enTitle }}</p>
          <div class="section-divider">
            <span class="divider-line"></span>
            <span class="divider-dot"></span>
            <span class="divider-line"></span>
          </div>
        </header>

        <!-- 引言 -->
        <div class="intro-quote reveal">
          <svg class="intro-quote-mark" viewBox="0 0 40 30" width="40" height="30" aria-hidden="true">
            <path d="M0 30 V16 C0 7 6 1 16 0 L16 6 C10 7 8 10 8 14 L16 14 V30 Z M22 30 V16 C22 7 28 1 38 0 L38 6 C32 7 30 10 30 14 L38 14 V30 Z" fill="currentColor"/>
          </svg>
          <p class="intro-text" v-html="introHtml"></p>
        </div>

        <!-- 一核·两翼·三维·四进·五模块 结构分层图 -->
        <div class="design-diagram reveal">
          <h3 class="design-title">{{ projectDesign.sub }}</h3>
          <div class="design-layers">
            <div
              v-for="layer in projectDesign.layers"
              :key="layer.key"
              class="design-layer"
              :class="'design-layer--' + layer.key"
            >
              <div class="layer-label">
                <span class="layer-label-cn">{{ layer.label }}</span>
              </div>
              <div class="layer-body">
                <!-- 一核：中心圆 -->
                <div v-if="layer.key === 'one'" class="core-wrap">
                  <div class="core-ring" aria-hidden="true"></div>
                  <div class="core-circle">
                    <span class="core-text">{{ layer.desc }}</span>
                  </div>
                </div>
                <!-- 其余层级：项目卡片 -->
                <div
                  v-for="(item, i) in layer.items"
                  :key="i"
                  class="layer-item"
                >
                  {{ item.name }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== ② 所获荣誉 ========== -->
    <section class="about-section about-section--band">
      <div class="container">
        <header class="section-header reveal">
          <span class="section-chapter">02</span>
          <h2 class="section-title">{{ honorWall.title }}</h2>
          <p class="section-en">{{ honorWall.enTitle }}</p>
          <div class="section-divider">
            <span class="divider-line"></span>
            <span class="divider-dot"></span>
            <span class="divider-line"></span>
          </div>
        </header>

        <div
          v-for="group in honorWall.groups"
          :key="group.id"
          class="honor-group reveal"
        >
          <h3 class="honor-group-title">
            <span class="honor-group-icon" v-html="honorIcon(group.icon)" />
            <span class="honor-group-name">{{ group.name }}</span>
            <span class="honor-group-count">{{ group.items.length }} 项</span>
            <span class="honor-group-line" aria-hidden="true"></span>
          </h3>
          <div class="honor-grid" :class="'honor-grid--' + group.id">
            <div
              v-for="(item, i) in group.items"
              :key="i"
              class="honor-card"
              @click="openPreview(item.img, item.title, item.sub)"
            >
              <div class="honor-card-cover">
                <img :src="assetUrl(item.img)" :alt="item.title" loading="lazy" />
                <div class="cover-mask">
                  <span class="cover-mask-btn">点击放大</span>
                </div>
              </div>
              <div class="honor-card-info">
                <h4 class="honor-card-title">{{ item.title }}</h4>
                <p class="honor-card-sub">{{ item.sub }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== ③ 特色优势 ========== -->
    <section class="about-section">
      <div class="container">
        <header class="section-header reveal">
          <span class="section-chapter">03</span>
          <h2 class="section-title">{{ advantages.title }}</h2>
          <p class="section-en">{{ advantages.enTitle }}</p>
          <div class="section-divider">
            <span class="divider-line"></span>
            <span class="divider-dot"></span>
            <span class="divider-line"></span>
          </div>
        </header>

        <div class="adv-grid reveal">
          <div
            v-for="(item, i) in advantages.items"
            :key="i"
            class="adv-card"
          >
            <div class="adv-num">0{{ i + 1 }}</div>
            <div class="adv-icon-badge" v-html="advIcon(item.icon)" />
            <h3 class="adv-title">{{ item.title }}</h3>
            <span class="adv-underline" aria-hidden="true"></span>
            <p class="adv-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== ④ 相关报道 ========== -->
    <section class="about-section about-section--band about-section--last">
      <div class="container">
        <header class="section-header reveal">
          <span class="section-chapter">04</span>
          <h2 class="section-title">{{ mediaReports.title }}</h2>
          <p class="section-en">{{ mediaReports.enTitle }}</p>
          <div class="section-divider">
            <span class="divider-line"></span>
            <span class="divider-dot"></span>
            <span class="divider-line"></span>
          </div>
          <p class="section-sub">{{ mediaReports.sub }}</p>
        </header>

        <!-- 媒体标签墙 -->
        <div class="outlet-wall reveal">
          <span
            v-for="(o, i) in mediaReports.outlets"
            :key="i"
            class="outlet-tag"
          >{{ o }}</span>
        </div>

        <!-- 报道截图网格 -->
        <div class="news-grid reveal">
          <div
            v-for="(item, i) in mediaReports.items"
            :key="i"
            class="news-card"
          >
            <div class="news-card-cover" @click="openPreview(item.img, item.title, item.media + ' · ' + item.date)">
              <img :src="assetUrl(item.img)" :alt="item.title" loading="lazy" />
              <div class="cover-mask">
                <span class="cover-mask-btn">点击放大</span>
              </div>
            </div>
            <div class="news-card-info">
              <div class="news-card-meta">
                <span class="news-card-media">{{ item.media }}</span>
                <span class="news-card-date">{{ item.date }}</span>
              </div>
              <h4 class="news-card-title">{{ item.title }}</h4>
              <a
                v-if="item.url"
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                class="news-card-link"
                @click.stop
              >
                访问原文
                <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                  <path d="M7 17 L17 7 M9 7 H17 V15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 图片放大预览 Modal ========== -->
    <Transition name="modal-fade">
      <div
        v-if="preview"
        class="modal-mask"
        @click.self="closePreview"
      >
        <div class="modal modal--preview">
          <button class="modal-close" @click="closePreview" aria-label="关闭">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
          <div class="preview-img-wrap">
            <img class="preview-img" :src="assetUrl(preview.img)" :alt="preview.title" />
          </div>
          <div class="preview-caption">
            <span class="preview-accent" aria-hidden="true"></span>
            <div class="preview-caption-text">
              <h3 class="preview-title">{{ preview.title }}</h3>
              <p v-if="preview.sub" class="preview-sub">{{ preview.sub }}</p>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.about-page {
  width: 100%;
  padding-top: $navbar-height;
  background-color: $color-bg;

  @include mixins.mobile-only {
    padding-top: $navbar-height-mobile;
  }
}

// ========== 滚动渐入 ==========
.reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.7s ease, transform 0.7s ease;

  &.is-visible {
    opacity: 1;
    transform: none;
  }
}

// ========== Banner ==========
// 背景/纹样放内层 banner-bg 并在其上裁切；
// 外层不设 overflow，数据条悬浮出界才不会被裁掉
.page-banner {
  position: relative;
  padding: $spacing-2xl 0 calc($spacing-2xl + 56px);
  color: $color-text-on-dark;
  text-align: center;
}

.banner-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 55%, $color-primary-light 100%);

  // 底部金色收边线
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: linear-gradient(90deg, transparent, $color-gold 30%, $color-gold 70%, transparent);
    opacity: 0.8;
  }

  .ornament {
    position: absolute;
    pointer-events: none;
    &.ornament-top-left { top: 0; left: 0; }
    &.ornament-bottom-right { bottom: 0; right: 0; transform: rotate(180deg); }
  }
}

.banner-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 0 $spacing-lg;
}

.breadcrumb {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  font-size: $font-size-sm;
  margin-bottom: $spacing-lg;
  opacity: 0.85;
}

.breadcrumb-link {
  color: $color-text-on-dark;
  transition: color $transition-fast;

  &:hover { color: $color-gold; }
}

.breadcrumb-sep { opacity: 0.5; }
.breadcrumb-current { color: $color-gold; }

.banner-title {
  font-size: $font-size-3xl;
  font-family: $font-serif;
  letter-spacing: 8px;
  text-indent: 8px; // 视觉居中修正

  @include mixins.mobile-only {
    font-size: $font-size-2xl;
    letter-spacing: 5px;
    text-indent: 5px;
  }
}

.banner-en {
  font-size: $font-size-sm;
  letter-spacing: 5px;
  opacity: 0.55;
  margin-top: $spacing-sm;
}

.banner-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  margin: $spacing-lg auto;
}

.divider-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: $color-gold;
}

.divider-line {
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, transparent, $color-gold, transparent);
}

.banner-sub {
  font-size: $font-size-base;
  letter-spacing: 3px;
  opacity: 0.85;
}

// ---- Banner 成果数据条 ----
.banner-stats {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  transform: translateY(50%);
  z-index: 2;
}

.banner-stats-inner {
  background: $color-bg-white;
  border-radius: $radius-md;
  box-shadow: $shadow-md;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: $spacing-lg 0;

  @include mixins.mobile-only {
    grid-template-columns: repeat(2, 1fr);
    row-gap: $spacing-lg;
    padding: $spacing-md 0;
  }
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  position: relative;

  // 分隔竖线（最后一列及移动端偶数列不加）
  &:not(:last-child)::after {
    content: '';
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 1px;
    height: 32px;
    background: $color-border;

    @include mixins.mobile-only {
      display: none;
    }
  }
}

.stat-num {
  font-family: $font-serif;
  font-size: 32px;
  font-weight: 700;
  color: $color-primary-dark;
  line-height: 1.1;
}

.stat-suffix {
  font-size: $font-size-sm;
  font-weight: 400;
  color: $color-gold-dark;
  margin-left: 3px;
}

.stat-label {
  font-size: $font-size-xs;
  color: $color-text-light;
  letter-spacing: 2px;
}

// ========== 通用 Section ==========
.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 $spacing-lg;
}

// 间距节奏：各区统一 48px 上下；色带区用白底区分
.about-section {
  padding: 48px 0;

  // 数据条占位补偿（条悬浮于 Banner 底部，需要额外上边距）
  &--first {
    padding-top: calc(48px + 56px);
  }

  &--band {
    background: $color-bg-white;
    border-top: 1px solid $color-border-light;
    border-bottom: 1px solid $color-border-light;
  }

  &--last {
    border-bottom: none;
  }
}

.section-header {
  text-align: center;
  margin-bottom: $spacing-lg;
}

.section-chapter {
  display: inline-block;
  font-family: $font-serif;
  font-size: $font-size-sm;
  color: $color-gold-dark;
  letter-spacing: 4px;
  margin-bottom: $spacing-sm;
  padding: 2px 14px;
  border: 1px solid rgba(201, 169, 97, 0.4);
  border-radius: 999px;
}

.section-title {
  font-size: $font-size-2xl;
  font-family: $font-serif;
  color: $color-primary-dark;
  letter-spacing: 5px;
}

.section-en {
  font-size: $font-size-xs;
  color: $color-text-light;
  letter-spacing: 4px;
  margin-top: $spacing-sm;
}

.section-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  margin-top: $spacing-md;

  .divider-line { width: 48px; height: 1px; }
}

// 色带上的分隔线颜色适配
.about-section--band .section-divider .divider-line {
  background: linear-gradient(90deg, transparent, $color-gold, transparent);
}

.section-sub {
  font-size: $font-size-sm;
  color: $color-text-light;
  margin-top: $spacing-md;
  letter-spacing: 2px;
}

// ========== ① 项目介绍 ==========
.intro-quote {
  max-width: 820px;
  margin: 0 auto $spacing-xl;
  text-align: center;
  padding: 0 $spacing-lg;
}

.intro-quote-mark {
  color: rgba(201, 169, 97, 0.45);
  margin-bottom: $spacing-sm;
}

.intro-text {
  font-size: $font-size-lg;
  line-height: 2.1;
  color: $color-text-regular;
  letter-spacing: 0.5px;

  // 高亮"触达"关键词
  :deep(.hl) {
    color: $color-primary;
    font-weight: 600;
    padding-bottom: 2px;
    border-bottom: 2px solid rgba(201, 169, 97, 0.5);
  }
}

// ---- 结构图 ----
.design-diagram {
  max-width: 780px;
  margin: 0 auto;
  padding: 40px 32px;
  background: $color-bg-white;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
}

.design-title {
  text-align: center;
  font-size: $font-size-base;
  font-family: $font-serif;
  color: $color-primary;
  letter-spacing: 3px;
  margin-bottom: 32px;
  position: relative;
  padding-bottom: 12px;

  &::after {
    content: '';
    position: absolute;
    left: 50%;
    bottom: 0;
    transform: translateX(-50%);
    width: 36px;
    height: 2px;
    background: $color-gold;
  }
}

.design-layers {
  display: flex;
  flex-direction: column;
  gap: 26px;
  position: relative;

  // 左侧时间轴竖线（连接各层标签）
  &::before {
    content: '';
    position: absolute;
    left: 30px; // 60px 标签宽的一半
    top: 20px;
    bottom: 20px;
    width: 1px;
    background: linear-gradient(180deg, $color-gold, $color-primary-light);
    opacity: 0.35;

    @include mixins.mobile-only {
      display: none;
    }
  }
}

.design-layer {
  display: flex;
  align-items: center;
  gap: $spacing-lg;

  @include mixins.mobile-only {
    flex-direction: column;
    gap: $spacing-sm;
  }
}

.layer-label {
  flex-shrink: 0;
  width: 60px;
  padding: 6px 0;
  text-align: center;
  color: $color-text-on-dark;
  font-family: $font-serif;
  font-size: $font-size-sm;
  letter-spacing: 2px;
  text-indent: 2px;
  border-radius: $radius-sm;
  position: relative;
  z-index: 1; // 盖住时间轴线
  box-shadow: $shadow-sm;

  @include mixins.mobile-only { width: 100%; }
}

// 各层标签色彩渐进（一核鎏金 → 五模块亮绿）
.design-layer--one .layer-label { background: linear-gradient(135deg, $color-gold, $color-gold-dark); }
.design-layer--two .layer-label { background: linear-gradient(135deg, $color-primary-dark, $color-primary); }
.design-layer--three .layer-label { background: linear-gradient(135deg, $color-primary, $color-primary-light); }
.design-layer--four .layer-label { background: linear-gradient(135deg, $color-primary-light, $color-accent); }
.design-layer--five .layer-label { background: linear-gradient(135deg, $color-accent, #6fae83); }

.layer-body {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px 14px;

  @include mixins.mobile-only { width: 100%; }
}

// 一核：中心圆 + 外圈虚线环
.core-wrap {
  position: relative;
  @include mixins.flex-center;
}

.core-ring {
  position: absolute;
  inset: -8px;
  border: 1px dashed rgba(201, 169, 97, 0.55);
  border-radius: 50%;
  animation: core-spin 24s linear infinite;
}

@keyframes core-spin {
  to { transform: rotate(360deg); }
}

.core-circle {
  width: 112px;
  height: 112px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, $color-primary-light, $color-primary-dark);
  border: 2px solid $color-gold;
  box-shadow: $shadow-md;
  @include mixins.flex-center;

  .core-text {
    color: $color-text-on-dark;
    font-family: $font-serif;
    font-size: $font-size-base;
    letter-spacing: 2px;
    text-indent: 2px;
    text-align: center;
  }
}

// 层级项目卡片
.layer-item {
  padding: 8px 20px;
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: $radius-sm;
  font-size: $font-size-sm;
  color: $color-text-regular;
  letter-spacing: 1px;
  transition: all $transition-base;

  &:hover {
    border-color: $color-gold;
    color: $color-primary-dark;
    transform: translateY(-2px);
    box-shadow: $shadow-sm;
  }
}

// 两翼卡片稍大
.design-layer--two .layer-item {
  padding: 11px 30px;
  font-family: $font-serif;
  font-size: $font-size-base;
  color: $color-primary-dark;
  border: 1px solid rgba(45, 90, 61, 0.35);
  background: rgba(45, 90, 61, 0.04);
}

// ========== ② 荣誉墙 ==========
.honor-group {
  & + .honor-group {
    margin-top: $spacing-xl;
  }
}

.honor-group-title {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  font-size: $font-size-lg;
  font-family: $font-serif;
  color: $color-primary-dark;
  letter-spacing: 2px;
  margin-bottom: $spacing-lg;
}

.honor-group-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(201, 169, 97, 0.14);
  color: $color-gold-dark;
  flex-shrink: 0;
}

.honor-group-count {
  font-size: $font-size-xs;
  font-weight: 400;
  font-family: $font-sans;
  color: $color-text-light;
  letter-spacing: 1px;
  padding: 2px 10px;
  background: $color-bg-alt;
  border-radius: 999px;
}

// 标题右侧延伸线
.honor-group-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, $color-border, transparent);
}

.honor-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: $spacing-lg;

  @include mixins.mobile-only {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: $spacing-md;
  }

  // 国家级立项：单张居中
  &--pioneer {
    grid-template-columns: 1fr;
    justify-items: center;

    .honor-card {
      width: min(340px, 100%);
    }
  }

  // 论文：横向卡片（封面左 + 信息右）
  &--papers {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    .honor-card {
      display: flex;
      align-items: stretch;
    }

    .honor-card-cover {
      width: 180px;
      flex-shrink: 0;
      aspect-ratio: auto;
      height: auto;
    }

    .honor-card-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    @include mixins.mobile-only {
      grid-template-columns: 1fr;

      .honor-card { flex-direction: column; }
      .honor-card-cover { width: 100%; aspect-ratio: 3 / 4; }
    }
  }

  // 表扬信：5 张一排
  &--praises {
    grid-template-columns: repeat(5, minmax(0, 1fr));

    @media (max-width: 1023px) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @include mixins.mobile-only {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}

// 证书装裱式卡片
.honor-card {
  background: $color-bg-white;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  overflow: hidden;
  cursor: pointer;
  transition: all $transition-base;
  position: relative;

  // 顶部金色装饰线
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, $color-gold, $color-gold-dark);
    transform: scaleX(0);
    transform-origin: center;
    transition: transform $transition-base;
    z-index: 1;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-md;
    border-color: rgba(201, 169, 97, 0.5);

    &::before { transform: scaleX(1); }

    .cover-mask { opacity: 1; }
  }
}

// 封面：米白衬底装裱感
.honor-card-cover {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: $color-bg-alt;
  padding: 10px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: $radius-sm;
    box-shadow: 0 1px 4px rgba(26, 60, 46, 0.12);
    transition: transform $transition-slow;
  }

  &:hover img { transform: scale(1.03); }
}

// 通用封面遮罩（荣誉 + 报道共用）
.cover-mask {
  position: absolute;
  inset: 10px;
  background: rgba(26, 60, 46, 0.45);
  border-radius: $radius-sm;
  @include mixins.flex-center;
  opacity: 0;
  transition: opacity $transition-base;
}

.cover-mask-btn {
  padding: 8px 20px;
  background: rgba(255, 255, 255, 0.94);
  border-radius: 999px;
  font-size: $font-size-sm;
  color: $color-primary-dark;
  letter-spacing: 2px;
  text-indent: 2px;
}

.honor-card-info {
  padding: $spacing-md $spacing-md $spacing-lg;
}

.honor-card-title {
  font-size: $font-size-sm;
  font-family: $font-serif;
  color: $color-text;
  line-height: 1.6;
  @include mixins.text-ellipsis-multi(2);
}

.honor-card-sub {
  font-size: $font-size-xs;
  color: $color-text-light;
  margin-top: $spacing-sm;
}

// ========== ③ 特色优势 ==========
.adv-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: $spacing-lg;

  @media (max-width: 1023px) {
    grid-template-columns: 1fr;
    max-width: 520px;
    margin: 0 auto;
  }
}

.adv-card {
  position: relative;
  padding: $spacing-2xl $spacing-xl $spacing-xl;
  background: $color-bg-white;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  text-align: center;
  transition: all $transition-base;
  overflow: hidden;

  // 底部渐变装饰（hover 浮现）
  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: linear-gradient(90deg, $color-gold, $color-accent);
    transform: scaleX(0);
    transform-origin: center;
    transition: transform $transition-base;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-md;
    border-color: rgba(201, 169, 97, 0.5);

    &::after { transform: scaleX(1); }

    .adv-icon-badge {
      background: $color-primary;
      border-color: $color-primary;
      color: $color-text-on-dark;
    }
  }
}

// 编号水印
.adv-num {
  position: absolute;
  top: $spacing-md;
  right: $spacing-lg;
  font-family: $font-serif;
  font-size: 56px;
  font-weight: 700;
  color: rgba(45, 90, 61, 0.06);
  line-height: 1;
  pointer-events: none;
}

// 图标徽章
.adv-icon-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: rgba(201, 169, 97, 0.1);
  border: 1px solid rgba(201, 169, 97, 0.35);
  color: $color-gold-dark;
  margin-bottom: $spacing-lg;
  transition: all $transition-base;
}

.adv-title {
  font-size: $font-size-lg;
  font-family: $font-serif;
  color: $color-primary-dark;
  letter-spacing: 3px;
  text-indent: 3px;
  margin-bottom: $spacing-sm;
}

// 标题下短金线
.adv-underline {
  display: block;
  width: 28px;
  height: 2px;
  background: $color-gold;
  margin: 0 auto $spacing-md;
}

.adv-desc {
  font-size: $font-size-sm;
  color: $color-text-regular;
  line-height: 1.9;
  text-align: justify;
}

// ========== ④ 相关报道 ==========
.outlet-wall {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: $spacing-md;
  margin-bottom: $spacing-xl;
}

.outlet-tag {
  padding: 8px 22px;
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: 999px;
  font-size: $font-size-sm;
  font-family: $font-serif;
  color: $color-text-regular;
  letter-spacing: 2px;
  transition: all $transition-base;

  &:hover {
    border-color: $color-gold;
    color: $color-gold-dark;
    background: $color-bg-white;
    transform: translateY(-2px);
    box-shadow: $shadow-sm;
  }
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: $spacing-lg;

  @media (max-width: 1023px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include mixins.mobile-only {
    grid-template-columns: 1fr;
    max-width: 400px;
    margin: 0 auto;
  }
}

.news-card {
  background: $color-bg;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  overflow: hidden;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-md;
    border-color: rgba(201, 169, 97, 0.5);

    .cover-mask { opacity: 1; }

    .news-card-link { color: $color-gold-dark; }
  }
}

.news-card-cover {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: $color-bg-alt;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: transform $transition-slow;
  }

  &:hover img { transform: scale(1.03); }
}

.news-card-info {
  padding: $spacing-md $spacing-md $spacing-lg;
}

.news-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-sm;
}

.news-card-media {
  display: inline-block;
  padding: 3px 12px;
  background: rgba(201, 169, 97, 0.14);
  border-radius: 999px;
  font-size: $font-size-xs;
  font-family: $font-serif;
  color: $color-gold-dark;
  letter-spacing: 1px;
}

.news-card-date {
  font-size: $font-size-xs;
  color: $color-text-light;
}

.news-card-title {
  font-size: $font-size-sm;
  font-family: $font-serif;
  color: $color-text;
  line-height: 1.6;
  margin-top: $spacing-sm;
  @include mixins.text-ellipsis-multi(2);
}

.news-card-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: $spacing-sm;
  font-size: $font-size-xs;
  color: $color-primary;
  letter-spacing: 1px;
  transition: color $transition-fast;

  &:hover { color: $color-gold-dark; }
}

// ========== 图片预览 Modal ==========
.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(18, 36, 25, 0.55);
  backdrop-filter: blur(3px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-lg;
}

.modal--preview {
  position: relative;
  background: $color-bg-white;
  border-radius: $radius-md;
  box-shadow: $shadow-lg;
  width: min(720px, 100%);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.modal-close {
  position: absolute;
  top: $spacing-md;
  right: $spacing-md;
  z-index: 1;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(26, 60, 46, 0.6);
  color: #fff;
  @include mixins.flex-center;
  transition: background $transition-base;

  &:hover { background: rgba(26, 60, 46, 0.85); }
}

.preview-img-wrap {
  overflow-y: auto;
  background: $color-bg-alt;
  display: flex;
  justify-content: center;
}

.preview-img {
  max-width: 100%;
  max-height: 66vh;
  object-fit: contain;
  display: block;
}

.preview-caption {
  display: flex;
  align-items: stretch;
  gap: $spacing-md;
  padding: $spacing-md $spacing-lg;
  border-top: 1px solid $color-border-light;
  background: $color-bg-white;
}

.preview-accent {
  flex-shrink: 0;
  width: 3px;
  border-radius: 2px;
  background: linear-gradient(180deg, $color-gold, $color-primary);
}

.preview-title {
  font-size: $font-size-base;
  font-family: $font-serif;
  color: $color-primary-dark;
  line-height: 1.5;
}

.preview-sub {
  font-size: $font-size-xs;
  color: $color-text-light;
  margin-top: $spacing-xs;
}

// ========== Modal 过渡 ==========
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity $transition-base;

  .modal {
    transition: transform $transition-base;
  }
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;

  .modal { transform: scale(0.96); }
}
</style>
