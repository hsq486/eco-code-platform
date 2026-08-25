<script setup>
// ============================================================
// Code.vue —— 生态法典栏目页（精简版）
// 顶部 banner + 3 板块切换器（知识库 / 案例库 / 资源库）
// 板块用 v-show + opacity 切换，保留用户浏览位置
// ============================================================
import { ref, computed } from 'vue'
import { volumes } from '@/config/codeKnowledgeConfig'
import { caseCategories, caseLibraryData } from '@/config/caseLibraryConfig'
import { assetUrl } from '@/utils/assets'

// ---------- 板块切换器 ----------
// 参考 Practice.vue 中"中国/广东"切换交互模式
const sections = [
  { id: 'knowledge', title: '生态环境法典知识库', enTitle: 'Knowledge Base' },
  { id: 'cases', title: '生态法治案例库', enTitle: 'Case Library' },
  { id: 'resources', title: '生态普法资源库', enTitle: 'Resource Library' }
]

// 当前激活板块（默认知识库）
const activeSection = ref('knowledge')

// 板块切换：保留浏览位置，平滑 opacity 过渡
const switchSection = (id) => {
  if (id === activeSection.value) return
  activeSection.value = id
}

// ---------- 法典知识库 ----------
// 数据从 src/config/codeKnowledgeConfig.js 引入
// 严格对齐《生态环境法典知识库.docx》5 编 59 章结构
// 每章含 6 字段：通俗解释 / 真实案例 / 案情概况 / 判决结果 / 典型意义 / 行动指南

// 当前激活的编
const activeVolume = ref('第一编')

// 当前章节展开 id（默认展开第一编第一章）
const expandedChapter = ref('1-1')

// 编切换：自动展开当前编第一章
const switchVolume = (no) => {
  if (no === activeVolume.value) return
  activeVolume.value = no
  const vol = volumes.find(v => v.no === no)
  expandedChapter.value = vol && vol.chapters.length ? vol.chapters[0].id : null
}

// 章节展开/收起
const toggleChapter = (id) => {
  expandedChapter.value = expandedChapter.value === id ? null : id
}

// 当前激活编下的章节列表
const currentVolumeChapters = computed(() => {
  const vol = volumes.find(v => v.no === activeVolume.value)
  return vol ? vol.chapters : []
})

// ---------- 生态法治案例库 ----------
// 数据从 src/config/caseLibraryConfig.js 引入
// 4 类 12 案，每案含：案由/处理机关/审结日期/案情概况/处理结果/典型意义/图片
const activeCaseCat = ref('admin')

const currentCases = computed(() =>
  caseLibraryData.filter(c => c.cat === activeCaseCat.value)
)

// ---------- 生态普法资源库 ----------
// 按类型分类：法律文本(law) · 普法视频(video) · 读物手册(book) · 公益讲座(lecture)
const resources = [
  {
    id: 'r1',
    type: 'law',
    typeLabel: '法律文本',
    title: '《中华人民共和国生态环境法典》全文',
    desc: '法典5编43章1044条正式文本，含目录、立法说明与条文对照表，是学习与适用法典的根本依据。',
    source: '全国人大常委会',
    action: '在线查阅'
  },
  {
    id: 'r2',
    type: 'law',
    title: '《生态环境法典》条文释义与适用指南',
    desc: '由立法专家与司法实务人员共同编写，逐条解读立法背景、适用要点与典型案例，配套新旧条文对照表。',
    source: '中国环境出版社',
    action: '在线查阅'
  },
  {
    id: 'r3',
    type: 'video',
    title: '《法典五分钟》系列普法短视频',
    desc: '面向公众的5分钟短视频系列，每集聚焦一个法典核心制度（环评、排污许可、损害赔偿等），用案例讲解法条。',
    source: '生态环境部宣传教育中心',
    action: '观看视频'
  },
  {
    id: 'r4',
    type: 'video',
    title: '《美丽中国·法典护航》纪录片',
    desc: '10集纪录片，记录法典施行后全国各地的生态文明实践案例，含青海、广东、云南等多地真实故事。',
    source: '中央广播电视总台',
    action: '观看视频'
  },
  {
    id: 'r5',
    type: 'book',
    title: '《公民生态环境行为手册》',
    desc: '面向公民的生活普法读物，从出行、消费、垃圾分类、节能等方面讲解法典义务与可行动方案。',
    source: '生态环境部',
    action: '下载手册'
  },
  {
    id: 'r6',
    type: 'book',
    title: '《企业环境合规指南》',
    desc: '面向企业的合规手册，含排污许可、环评、损害赔偿、按日计罚、双罚制等核心制度合规要点与风险清单。',
    source: '中华全国工商业联合会',
    action: '下载手册'
  },
  {
    id: 'r7',
    type: 'lecture',
    title: '全国生态日主题普法讲座',
    desc: '每年8月15日全国生态日前后举办的线上线下结合讲座，邀请立法专家、法官、检察官讲解法典新规与典型案例。',
    source: '各地中级人民法院',
    action: '预约讲座'
  },
  {
    id: 'r8',
    type: 'lecture',
    title: '"送法进企业·进社区·进校园"巡回讲座',
    desc: '面向企业、社区、学校三类重点群体的流动普法讲座，结合属地真实案例讲解法典义务与法律风险。',
    source: '司法部普法与依法治理局',
    action: '预约讲座'
  }
]
</script>

<template>
  <div class="code-page">
    <!-- ========== 页面顶部 Banner ========== -->
    <section class="page-banner">
      <!-- 装饰纹样 -->
      <div class="ornament ornament-top-left">
        <svg viewBox="0 0 200 200" width="180" height="180" aria-hidden="true">
          <path d="M0 0 C 60 20, 80 80, 40 140 C 20 160, 0 180, 0 180 Z" fill="#c9a961" opacity="0.12" />
          <path d="M0 0 C 100 30, 130 100, 70 180 C 50 190, 30 200, 10 200 C 50 160, 60 100, 20 50 C 10 30, 0 10, 0 0 Z" fill="#5a9b6e" opacity="0.15" />
        </svg>
      </div>
      <div class="ornament ornament-bottom-right">
        <svg viewBox="0 0 200 200" width="200" height="200" aria-hidden="true">
          <path d="M200 200 C 140 180, 120 120, 160 60 C 180 40, 200 20, 200 20 Z" fill="#c9a961" opacity="0.1" />
          <path d="M200 200 C 100 170, 70 100, 130 20 C 150 10, 170 0, 190 0 C 150 40, 140 100, 180 150 C 190 170, 200 190, 200 200 Z" fill="#5a9b6e" opacity="0.12" />
        </svg>
      </div>

      <!-- 卷轴图标 -->
      <div class="banner-scroll">
        <svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true">
          <defs>
            <linearGradient id="goldScrollGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#e6c98a" />
              <stop offset="100%" stop-color="#a8893f" />
            </linearGradient>
          </defs>
          <rect x="10" y="18" width="60" height="44" rx="2" fill="#f8f6f0" />
          <rect x="12" y="20" width="56" height="40" rx="1" fill="none" stroke="url(#goldScrollGrad)" stroke-width="1.5" />
          <rect x="6" y="14" width="10" height="52" rx="2" fill="url(#goldScrollGrad)" />
          <rect x="64" y="14" width="10" height="52" rx="2" fill="url(#goldScrollGrad)" />
          <line x1="20" y1="30" x2="60" y2="30" stroke="#2d5a3d" stroke-width="1.2" />
          <line x1="20" y1="38" x2="60" y2="38" stroke="#2d5a3d" stroke-width="1.2" />
          <line x1="20" y1="46" x2="60" y2="46" stroke="#2d5a3d" stroke-width="1.2" />
          <line x1="20" y1="54" x2="50" y2="54" stroke="#2d5a3d" stroke-width="1.2" />
        </svg>
      </div>

      <div class="banner-content">
        <nav class="breadcrumb">
          <router-link to="/">首页</router-link>
          <span class="separator">›</span>
          <span class="current">生态法典</span>
        </nav>
        <h1 class="banner-title">生态法典</h1>
        <div class="banner-divider">
          <span class="divider-diamond"></span>
        </div>
        <p class="banner-subtitle">
          ECOLOGY CODE · 生态文明法治建设的里程碑文献
        </p>
        <p class="banner-tagline">
          汇生态法治之大成 · 固绿水青山之根基
        </p>
      </div>
    </section>

    <!-- ========== 板块切换器（参考地方实践页中国/广东切换样式） ========== -->
    <section class="section-switcher container">
      <div class="switcher-tabs" role="tablist" aria-label="板块切换">
        <button
          v-for="s in sections"
          :key="s.id"
          class="switcher-tab"
          :class="{ active: activeSection === s.id }"
          role="tab"
          :aria-selected="activeSection === s.id"
          @click="switchSection(s.id)"
        >
          <span class="switcher-tab-title">{{ s.title }}</span>
          <span class="switcher-tab-en">{{ s.enTitle }}</span>
        </button>
      </div>
    </section>

    <!-- ========== 内容区：3 板块叠加切换（v-show + opacity 保留浏览位置） ========== -->
    <main class="section-main container">
      <!-- 板块一：法典知识库 -->
      <section
        class="section-layer"
        :class="{ 'is-active': activeSection === 'knowledge' }"
        :aria-hidden="activeSection !== 'knowledge'"
      >

        <!-- 一级 tab：5 编切换 -->
        <div class="vol-tabs" role="tablist" aria-label="法典编切换">
          <button
            v-for="v in volumes"
            :key="v.no"
            class="vol-tab"
            :class="{ active: v.no === activeVolume }"
            role="tab"
            :aria-selected="v.no === activeVolume"
            @click="switchVolume(v.no)"
          >
            <span class="vol-tab-no">{{ v.no }}</span>
            <span class="vol-tab-title">{{ v.title }}</span>
            <span class="vol-tab-en">{{ v.enTitle }}</span>
          </button>
        </div>

        <!-- 二级：当前编下章节 accordion 列表 -->
        <transition name="vol-fade" mode="out-in">
          <div :key="activeVolume" class="ch-list">
            <article
              v-for="c in currentVolumeChapters"
              :key="c.id"
              class="ch-item"
              :class="{ expanded: c.id === expandedChapter }"
            >
              <!-- 章节头部：点击展开/收起 -->
              <button
                class="ch-head"
                :aria-expanded="c.id === expandedChapter"
                @click="toggleChapter(c.id)"
              >
                <div class="ch-head-left">
                  <span class="ch-no">{{ c.no }}</span>
                  <h3 class="ch-title">{{ c.title }}</h3>
                </div>
                <div class="ch-head-right">
                  <svg class="ch-toggle-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path d="M6 9 L 12 15 L 18 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </button>

              <!-- 展开内容：6 模块（通俗解释/真实案例/案情概况/判决结果/典型意义/行动指南） -->
              <transition name="ch-expand">
                <div v-if="c.id === expandedChapter" class="ch-body">
                  <!-- 通俗解释 -->
                  <div v-if="c.plain" class="ch-mod ch-mod--plain">
                    <div class="ch-mod-head">
                      <svg class="ch-mod-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                        <path d="M4 5 C 4 4, 5 3, 6 3 L 18 3 C 19 3, 20 4, 20 5 L 20 14 C 20 15, 19 16, 18 16 L 8 16 L 4 20 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
                        <line x1="8" y1="8" x2="16" y2="8" stroke="currentColor" stroke-width="1.4"/>
                        <line x1="8" y1="11" x2="14" y2="11" stroke="currentColor" stroke-width="1.4"/>
                      </svg>
                      <span class="ch-mod-label">通俗解释</span>
                    </div>
                    <p class="ch-mod-text">{{ c.plain }}</p>
                  </div>

                  <!-- 真实案例 -->
                  <div v-if="c.case" class="ch-mod ch-mod--case">
                    <div class="ch-mod-head">
                      <svg class="ch-mod-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                        <path d="M12 2 L 14.5 8.5 L 21.5 9 L 16 13.5 L 17.8 20.5 L 12 16.5 L 6.2 20.5 L 8 13.5 L 2.5 9 L 9.5 8.5 Z" fill="currentColor"/>
                      </svg>
                      <span class="ch-mod-label">真实案例</span>
                    </div>
                    <p class="ch-mod-text">{{ c.case }}</p>
                  </div>

                  <!-- 案情概况 -->
                  <div v-if="c.fact" class="ch-mod ch-mod--fact">
                    <div class="ch-mod-head">
                      <svg class="ch-mod-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                        <rect x="4" y="3" width="16" height="18" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
                        <line x1="8" y1="8" x2="16" y2="8" stroke="currentColor" stroke-width="1.4"/>
                        <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" stroke-width="1.4"/>
                        <line x1="8" y1="16" x2="13" y2="16" stroke="currentColor" stroke-width="1.4"/>
                      </svg>
                      <span class="ch-mod-label">案情概况</span>
                    </div>
                    <p class="ch-mod-text">{{ c.fact }}</p>
                  </div>

                  <!-- 判决结果 -->
                  <div v-if="c.ruling" class="ch-mod ch-mod--ruling">
                    <div class="ch-mod-head">
                      <svg class="ch-mod-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                        <path d="M12 3 L 21 7 V 13 C 21 17, 17 20, 12 21 C 7 20, 3 17, 3 13 V 7 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
                        <path d="M8 12 L 11 15 L 16 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      <span class="ch-mod-label">判决结果</span>
                    </div>
                    <p class="ch-mod-text">{{ c.ruling }}</p>
                  </div>

                  <!-- 典型意义 -->
                  <div v-if="c.significance" class="ch-mod ch-mod--significance">
                    <div class="ch-mod-head">
                      <svg class="ch-mod-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/>
                        <path d="M9 12 L 11 14 L 15 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M12 3 V 5 M12 19 V 21 M3 12 H 5 M19 12 H 21" stroke="currentColor" stroke-width="1.2"/>
                      </svg>
                      <span class="ch-mod-label">典型意义</span>
                    </div>
                    <p class="ch-mod-text">{{ c.significance }}</p>
                  </div>

                  <!-- 行动指南 -->
                  <div v-if="c.action && c.action.length" class="ch-mod ch-mod--action">
                    <div class="ch-mod-head">
                      <svg class="ch-mod-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                        <path d="M5 12 L 10 17 L 19 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                      <span class="ch-mod-label">行动指南</span>
                    </div>
                    <ul class="ch-action-list">
                      <li v-for="(a, i) in c.action" :key="i">
                        <span class="ch-action-check" aria-hidden="true">›</span>
                        <span>{{ a }}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </transition>
            </article>
          </div>
        </transition>
      </section>

      <!-- 板块二：生态法治案例库 -->
      <section
        class="section-layer"
        :class="{ 'is-active': activeSection === 'cases' }"
        :aria-hidden="activeSection !== 'cases'"
      >


        <!-- 案例分类 tab -->
        <div class="case-cat-tabs">
          <button
            v-for="c in caseCategories"
            :key="c.id"
            class="case-cat-tab"
            :class="{ active: activeCaseCat === c.id }"
            @click="activeCaseCat = c.id"
          >{{ c.label }}</button>
        </div>

        <div class="case-grid">
          <article
            v-for="cs in currentCases"
            :key="cs.caseNo + cs.title"
            class="case-card"
          >
            <!-- 案例图片 -->
            <div v-if="cs.images && cs.images.length" class="case-card-images">
              <img
                v-for="(img, i) in cs.images"
                :key="i"
                :src="assetUrl(img)"
                :alt="cs.title"
                loading="lazy"
                class="case-card-img"
              />
            </div>

            <!-- 案例头部：案例编号 + 标题 -->
            <div class="case-card-head">
              <span class="case-card-no">{{ cs.caseNo }}</span>
              <h3 class="case-card-title">{{ cs.title }}</h3>
            </div>

            <!-- 元信息：案由 / 处理机关 / 审结日期 -->
            <div class="case-card-meta">
              <div class="meta-item">
                <span class="meta-label">案由</span>
                <span class="meta-value">{{ cs.cause }}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">处理机关</span>
                <span class="meta-value">{{ cs.authority }}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">审结日期</span>
                <span class="meta-value">{{ cs.date }}</span>
              </div>
            </div>

            <!-- 案情概况 -->
            <div class="case-card-mod">
              <span class="case-card-label">案情概况</span>
              <p>{{ cs.fact }}</p>
            </div>

            <!-- 处理结果 -->
            <div class="case-card-mod">
              <span class="case-card-label">处理结果</span>
              <p>{{ cs.result }}</p>
            </div>

            <!-- 典型意义 -->
            <div class="case-card-mod case-card-mod--insight">
              <span class="case-card-label">典型意义</span>
              <p>{{ cs.significance }}</p>
            </div>

            <!-- 图源 -->
            <div v-if="cs.source" class="case-card-source">
              图源：{{ cs.source }}
            </div>
          </article>
        </div>
      </section>

      <!-- 板块三：生态普法资源库 -->
      <section
        class="section-layer"
        :class="{ 'is-active': activeSection === 'resources' }"
        :aria-hidden="activeSection !== 'resources'"
      >

        <div class="res-grid">
          <article
            v-for="r in resources"
            :key="r.id"
            class="res-card"
            :class="'res-card--' + r.type"
          >
            <div class="res-card-icon">
              <svg v-if="r.type === 'law'" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <path d="M3 6 L 21 6 L 21 8 L 3 8 Z M 11 8 L 13 8 L 13 18 L 17 18 L 17 20 L 7 20 L 7 18 L 11 18 Z" fill="currentColor"/>
              </svg>
              <svg v-else-if="r.type === 'video'" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/>
                <path d="M10 10 L 16 12 L 10 14 Z" fill="currentColor"/>
              </svg>
              <svg v-else-if="r.type === 'book'" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <path d="M4 4 L 12 6 L 20 4 L 20 18 L 12 20 L 4 18 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
                <line x1="12" y1="6" x2="12" y2="20" stroke="currentColor" stroke-width="1.6"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/>
                <path d="M5 8 L 9 10 M 15 10 L 19 8 M 5 16 L 9 14 M 15 14 L 19 16 M 12 3 L 12 6 M 12 18 L 12 21" fill="none" stroke="currentColor" stroke-width="1.6"/>
              </svg>
            </div>
            <div class="res-card-body">
              <span class="res-card-type">{{ r.typeLabel }}</span>
              <h3 class="res-card-title">{{ r.title }}</h3>
              <p class="res-card-desc">{{ r.desc }}</p>
              <div class="res-card-meta">
                <span class="res-card-source">{{ r.source }}</span>
                <span class="res-card-action">{{ r.action }}</span>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>

    <!-- ======== 页末装饰 ======== -->
    <div class="page-ending">
      <svg viewBox="0 0 400 30" width="100%" height="30" aria-hidden="true">
        <line x1="0" y1="15" x2="150" y2="15" stroke="#c9a961" stroke-width="0.8" opacity="0.5" />
        <polygon points="175,5 200,15 225,5 210,15 225,25 200,15 175,25 190,15" fill="#c9a961" opacity="0.7" />
        <line x1="250" y1="15" x2="400" y2="15" stroke="#c9a961" stroke-width="0.8" opacity="0.5" />
      </svg>
      <p class="ending-text">生态法典数字传播平台 · 生态法典篇</p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.code-page {
  width: 100%;
  padding-top: $navbar-height;
  background-color: $color-bg;

  @include mixins.mobile-only {
    padding-top: $navbar-height-mobile;
  }
}

// ========== Banner ==========
.page-banner {
  position: relative;
  padding: $spacing-2xl 0;
  background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 50%, $color-primary-light 100%);
  color: $color-text-on-dark;
  text-align: center;
  overflow: hidden;
  min-height: 360px;
  display: flex;
  align-items: center;

  .ornament {
    position: absolute;
    pointer-events: none;
    &.ornament-top-left { top: 0; left: 0; }
    &.ornament-bottom-right { bottom: 0; right: 0; transform: rotate(180deg); }
  }

  .banner-scroll {
    margin: 0 auto $spacing-md;
    filter: drop-shadow(0 4px 12px rgba(0,0,0,0.25));
  }

  .banner-content {
    position: relative;
    z-index: 1;
    width: 100%;
  }

  .breadcrumb {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: $spacing-sm;
    margin-bottom: $spacing-lg;
    font-size: $font-size-sm;

    a {
      color: rgba(248, 246, 240, 0.65);
      transition: color $transition-fast;
      &:hover { color: $color-gold; }
    }
    .separator { color: rgba(248, 246, 240, 0.35); }
    .current { color: $color-gold; letter-spacing: 1px; }
  }

  .banner-title {
    font-size: 56px;
    font-weight: 900;
    letter-spacing: 10px;
    margin-bottom: $spacing-md;
    text-shadow: 0 2px 16px rgba(0,0,0,0.3);

    @include mixins.mobile-only {
      font-size: 36px;
      letter-spacing: 5px;
    }
  }

  .banner-divider {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: $spacing-md;

    .divider-diamond {
      width: 8px; height: 8px;
      background-color: $color-gold;
      transform: rotate(45deg);
      position: relative;
      &::before, &::after {
        content: '';
        position: absolute;
        top: 50%;
        width: 50px;
        height: 1px;
        background-color: rgba(201,169,97,0.6);
      }
      &::before { right: 14px; }
      &::after  { left: 14px; }
    }
  }

  .banner-subtitle {
    font-size: $font-size-sm;
    letter-spacing: 4px;
    color: rgba(248, 246, 240, 0.7);
    margin-bottom: $spacing-xs;
  }

  .banner-tagline {
    font-family: $font-serif;
    font-size: $font-size-lg;
    color: $color-gold;
    letter-spacing: 6px;
    margin-top: $spacing-sm;

    @include mixins.mobile-only {
      font-size: $font-size-base;
      letter-spacing: 3px;
    }
  }
}

// ========== 板块切换器（参考地方实践页中国/广东切换样式） ==========
.section-switcher {
  margin-top: $spacing-2xl;
  display: flex;
  justify-content: center;

  @include mixins.mobile-only {
    margin-top: $spacing-xl;
  }
}

.switcher-tabs {
  display: inline-flex;
  gap: 4px;
  padding: 6px;
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  box-shadow: $shadow-sm;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 100%;

  @include mixins.mobile-only {
    flex-direction: column;
    width: 100%;
  }
}

.switcher-tab {
  appearance: none;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: $spacing-sm $spacing-lg;
  border-radius: $radius-sm;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  transition: all $transition-base;
  color: $color-text-light;

  &:hover {
    background: rgba(45, 90, 61, 0.06);
    color: $color-primary;
  }

  &.active {
    background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 100%);
    color: $color-text-on-dark;
    box-shadow: 0 2px 8px rgba(45, 90, 61, 0.25);
  }
}

.switcher-tab-title {
  font-size: $font-size-base;
  letter-spacing: 2px;
  font-weight: 600;
}

.switcher-tab-en {
  font-size: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
  opacity: 0.7;
}

// ========== 内容区：3 板块叠加切换（v-show + opacity 保留浏览位置） ==========
.section-main {
  position: relative;
  margin-top: $spacing-lg;
  margin-bottom: $spacing-2xl;
  min-height: 600px;
}

.section-layer {
  opacity: 0;
  pointer-events: none;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  transition: opacity 0.35s ease;

  &.is-active {
    opacity: 1;
    pointer-events: auto;
    position: relative;
  }
}

.section-header {
  text-align: center;
  margin-bottom: $spacing-xl;
  padding-bottom: $spacing-lg;
  border-bottom: 1px solid $color-border-light;

  .section-title {
    font-size: $font-size-2xl;
    font-family: $font-serif;
    color: $color-primary;
    letter-spacing: 4px;
    margin-bottom: $spacing-sm;
  }

  .section-desc {
    font-size: $font-size-sm;
    color: $color-text-light;
    line-height: 1.9;
    max-width: 720px;
    margin: 0 auto;

    strong {
      color: $color-primary;
      font-weight: 600;
    }
  }
}

// ========== 案例库 ==========
.case-cat-tabs {
  display: flex;
  justify-content: center;
  gap: $spacing-sm;
  margin-bottom: $spacing-xl;
  flex-wrap: wrap;
}

.case-cat-tab {
  appearance: none;
  border: 1px solid $color-border;
  background: $color-bg-white;
  cursor: pointer;
  padding: $spacing-xs $spacing-lg;
  border-radius: 999px;
  font-size: $font-size-sm;
  color: $color-text-regular;
  letter-spacing: 2px;
  transition: all $transition-base;

  &:hover {
    border-color: $color-gold;
    color: $color-primary;
  }

  &.active {
    background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 100%);
    color: $color-text-on-dark;
    border-color: transparent;
  }
}

.case-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-lg;

  @include mixins.mobile-only {
    grid-template-columns: 1fr;
  }
}

.case-card {
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all $transition-base;

  &:hover {
    border-color: rgba(201, 169, 97, 0.5);
    box-shadow: $shadow-sm;
  }
}

// 案例图片
.case-card-images {
  display: flex;
  gap: 2px;
  height: 200px;

  .case-card-img {
    flex: 1;
    width: 100%;
    height: 100%;
    object-fit: cover;
    min-width: 0;
  }
}

// 案例头部
.case-card-head {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-md $spacing-lg;
  border-bottom: 1px dashed $color-border-light;

  .case-card-no {
    flex-shrink: 0;
    padding: 2px 10px;
    background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 100%);
    color: $color-text-on-dark;
    font-size: $font-size-xs;
    font-weight: 600;
    letter-spacing: 1px;
    border-radius: 3px;
  }
}

.case-card-title {
  font-size: $font-size-base;
  font-family: $font-serif;
  color: $color-primary-dark;
  letter-spacing: 1px;
  line-height: 1.5;
  margin: 0;
}

// 元信息
.case-card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm $spacing-lg;
  padding: $spacing-sm $spacing-lg;
  background: $color-bg;

  .meta-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: $font-size-xs;
  }

  .meta-label {
    color: $color-text-light;
    flex-shrink: 0;
  }

  .meta-value {
    color: $color-primary;
    font-weight: 500;
  }
}

// 案情/处理结果/典型意义 模块
.case-card-mod {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: $spacing-sm $spacing-lg;
  border-left: 3px solid $color-border;
  margin-left: $spacing-lg;

  .case-card-label {
    font-size: $font-size-xs;
    font-weight: 700;
    letter-spacing: 2px;
    color: $color-text-light;
  }

  p {
    margin: 0;
    font-size: $font-size-sm;
    line-height: 1.8;
    color: $color-text-regular;
    text-align: justify;
  }

  &.case-card-mod--insight {
    border-left-color: $color-gold;

    .case-card-label { color: $color-gold; }
    p { color: $color-primary-dark; font-weight: 500; }
  }
}

// 图源
.case-card-source {
  padding: $spacing-xs $spacing-lg $spacing-sm;
  font-size: 11px;
  color: $color-text-light;
  text-align: right;
  border-top: 1px dashed $color-border-light;
}

// ========== 资源库 ==========
.res-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-lg;

  @include mixins.mobile-only {
    grid-template-columns: 1fr;
  }
}

.res-card {
  display: flex;
  gap: $spacing-md;
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  padding: $spacing-lg;
  transition: all $transition-base;

  &:hover {
    border-color: rgba(201, 169, 97, 0.5);
    box-shadow: $shadow-sm;
    transform: translateY(-2px);
  }

  .res-card-icon {
    flex-shrink: 0;
    width: 56px; height: 56px;
    border-radius: $radius-sm;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(45, 90, 61, 0.08);
    color: $color-primary;
  }

  &.res-card--law .res-card-icon {
    color: $color-gold;
    background: rgba(201, 169, 97, 0.08);
  }
  &.res-card--video .res-card-icon {
    color: #5a9b6e;
    background: rgba(90, 155, 110, 0.08);
  }
  &.res-card--book .res-card-icon {
    color: $color-primary-dark;
    background: rgba(45, 90, 61, 0.08);
  }
  &.res-card--lecture .res-card-icon {
    color: #a8893f;
    background: rgba(168, 137, 63, 0.08);
  }

  .res-card-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .res-card-type {
    font-size: $font-size-xs;
    color: $color-gold;
    letter-spacing: 1px;
    font-weight: 600;
  }

  .res-card-title {
    font-size: $font-size-base;
    font-family: $font-serif;
    color: $color-primary-dark;
    letter-spacing: 1px;
    margin: 0;
  }

  .res-card-desc {
    font-size: $font-size-sm;
    color: $color-text-regular;
    line-height: 1.8;
    margin: 0;
    text-align: justify;
  }

  .res-card-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: $spacing-xs;
    padding-top: $spacing-xs;
    border-top: 1px dashed $color-border-light;

    .res-card-source {
      font-size: $font-size-xs;
      color: $color-text-light;
    }
    .res-card-action {
      font-size: $font-size-xs;
      color: $color-primary;
      font-weight: 600;
    }
  }
}

// ========== 页末装饰 ==========
.page-ending {
  text-align: center;
  margin-top: $spacing-2xl;
  padding-top: $spacing-lg;
  border-top: none;

  .ending-text {
    margin-top: $spacing-md;
    font-family: $font-serif;
    font-size: $font-size-sm;
    color: $color-text-light;
    letter-spacing: 3px;
  }
}

// ========== 法典知识库 ==========
// 一级 tab：5 编
.vol-tabs {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  margin-top: $spacing-lg;
  padding: 6px;
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  box-shadow: $shadow-sm;

  @include mixins.mobile-only {
    grid-template-columns: repeat(2, 1fr);
    gap: 4px;
  }
}

.vol-tab {
  appearance: none;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: $spacing-sm $spacing-xs;
  border-radius: $radius-sm;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  transition: all $transition-base;
  color: $color-text-light;

  &:hover {
    background: rgba(45, 90, 61, 0.06);
    color: $color-primary;
  }

  &.active {
    background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 100%);
    color: $color-text-on-dark;
    box-shadow: 0 2px 8px rgba(45, 90, 61, 0.25);

    .vol-tab-no { color: $color-gold; }
    .vol-tab-en { color: rgba(248, 246, 240, 0.65); }
  }
}

.vol-tab-no {
  font-size: $font-size-xs;
  font-weight: 700;
  letter-spacing: 1px;
  color: $color-primary-dark;
}

.vol-tab-title {
  font-size: $font-size-sm;
  letter-spacing: 2px;
  font-weight: 600;
}

.vol-tab-en {
  font-size: 9px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: $color-text-light;
}

// 二级：章节列表
.ch-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
  margin-top: $spacing-lg;
}

.ch-item {
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  overflow: hidden;
  transition: all $transition-base;

  &.expanded {
    border-color: rgba(201, 169, 97, 0.55);
    box-shadow: $shadow-sm;
  }
}

// 章节头部
.ch-head {
  appearance: none;
  width: 100%;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: $spacing-md $spacing-lg;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-sm;
  text-align: left;
  transition: background $transition-base;

  &:hover {
    background: rgba(201, 169, 97, 0.06);
  }

  .ch-item.expanded & {
    background: linear-gradient(90deg, rgba(45, 90, 61, 0.04) 0%, transparent 100%);
    border-bottom: 1px solid rgba(201, 169, 97, 0.3);
  }
}

.ch-head-left {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  min-width: 0;
  flex: 1 1 auto;
}

.ch-no {
  flex-shrink: 0;
  font-size: $font-size-xs;
  font-weight: 700;
  color: $color-gold;
  padding: 3px 8px;
  border: 1px solid rgba(201, 169, 97, 0.5);
  border-radius: 4px;
  background: rgba(201, 169, 97, 0.08);
  letter-spacing: 1px;
}

.ch-title {
  font-size: $font-size-base;
  font-family: $font-serif;
  color: $color-primary-dark;
  letter-spacing: 2px;
  font-weight: 700;
  line-height: 1.4;
  margin: 0;
}

.ch-head-right {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  flex-shrink: 0;
}

.ch-article {
  font-size: $font-size-xs;
  color: $color-text-light;
  letter-spacing: 0.5px;
  font-family: $font-serif;

  @include mixins.mobile-only {
    display: none;
  }
}

.ch-toggle-icon {
  color: $color-text-light;
  transition: transform $transition-base;

  .ch-item.expanded & {
    transform: rotate(180deg);
    color: $color-primary;
  }
}

// 展开内容
.ch-body {
  padding: $spacing-md $spacing-lg $spacing-lg;
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.ch-mod {
  position: relative;
  padding-left: $spacing-md;
  border-left: 3px solid $color-border;

  &.ch-mod--plain        { border-left-color: #5a9b6e; }
  &.ch-mod--case         { border-left-color: #a8893f; }
  &.ch-mod--fact         { border-left-color: #7a8a4f; }
  &.ch-mod--ruling       { border-left-color: #8b4a3a; }
  &.ch-mod--significance { border-left-color: #2d5a3d; }
  &.ch-mod--action       { border-left-color: $color-primary; }
}

.ch-mod-head {
  display: flex;
  align-items: center;
  gap: $spacing-xs;
  margin-bottom: $spacing-xs;

  .ch-mod-icon { flex-shrink: 0; }
  .ch-mod-label {
    font-size: $font-size-xs;
    font-weight: 700;
    letter-spacing: 2px;
  }

  .ch-mod--plain &        { color: #5a9b6e; }
  .ch-mod--case &         { color: #8d6f30; }
  .ch-mod--fact &         { color: #617038; }
  .ch-mod--ruling &       { color: #6b3829; }
  .ch-mod--significance & { color: #2d5a3d; }
  .ch-mod--action &       { color: $color-primary; }
}

.ch-mod-text {
  font-size: $font-size-sm;
  line-height: 1.9;
  color: $color-text-regular;
  text-align: justify;
  margin: 0;
}

.ch-action-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;

  li {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    font-size: $font-size-sm;
    line-height: 1.7;
    color: $color-text-regular;
  }

  .ch-action-check {
    flex-shrink: 0;
    color: $color-primary;
    font-weight: 700;
    line-height: 1.7;
  }
}

// 章节切换过渡
.vol-fade-enter-active,
.vol-fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.vol-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.vol-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

// 章节展开过渡
.ch-expand-enter-active,
.ch-expand-leave-active {
  transition: opacity 0.3s ease, max-height 0.4s ease;
  overflow: hidden;
  max-height: 2400px;
}
.ch-expand-enter-from,
.ch-expand-leave-to {
  opacity: 0;
  max-height: 0;
}
</style>
