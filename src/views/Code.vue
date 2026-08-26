<script setup>
// ============================================================
// Code.vue —— 生态法典栏目页（精简版）
// 顶部 banner + 3 板块切换器（知识库 / 案例库 / 资源库）
// 板块用 v-show + opacity 切换，保留用户浏览位置
// ============================================================
import { ref, computed } from 'vue'
import { volumes } from '@/config/codeKnowledgeConfig'
import { caseCategories, caseLibraryData } from '@/config/caseLibraryConfig'
import { resourceSections, resourceLibraryData, extraDownloads } from '@/config/resourceLibraryConfig'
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

// ---------- 下载法典 PDF ----------
const downloadToast = ref('')
const onDownloadClick = () => {
  downloadToast.value = '下载开始，请留意浏览器下载提示'
  setTimeout(() => { downloadToast.value = '' }, 3000)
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
// 数据从 src/config/resourceLibraryConfig.js 引入
// 7 类中只启用 enabled=true 的两类（普法海报 / 互动题库）纵向堆叠呈现
const activeResSections = computed(() =>
  resourceSections.filter(s => s.enabled)
)
const resItemsBySection = computed(() => {
  const map = {}
  activeResSections.value.forEach(s => { map[s.id] = [] })
  resourceLibraryData.forEach(r => {
    if (map[r.section]) map[r.section].push(r)
  })
  return map
})

// ---------- 资源预览 Modal（海报大图） ----------
const previewModal = ref(null)  // { resource: object, kind: 'poster' | 'quiz' }
const openPosterPreview = (r) => { previewModal.value = { resource: r, kind: 'poster' } }
const closePreview = () => { previewModal.value = null }

// ---------- 互动题库答题 Modal ----------
// quizState 结构：
//  { resource, idx: 当前题目索引, answers: [index/null], submitted: bool, score: number }
const quizState = ref(null)
const openQuiz = (r) => {
  const total = r.questions?.length ?? 0
  quizState.value = {
    resource: r,
    idx: 0,
    answers: new Array(total).fill(null),
    submitted: false,
    score: 0,
  }
}
const closeQuiz = () => { quizState.value = null }
const currentQuizQuestion = computed(() => {
  if (!quizState.value) return null
  return quizState.value.resource.questions?.[quizState.value.idx] ?? null
})
const quizTotal = computed(() => quizState.value?.answers?.length ?? 0)
const setQuizAnswer = (val) => {
  if (!quizState.value || quizState.value.submitted) return
  quizState.value.answers[quizState.value.idx] = val
}
const quizPrev = () => {
  if (!quizState.value) return
  quizState.value.idx = Math.max(0, quizState.value.idx - 1)
}
const quizNext = () => {
  if (!quizState.value) return
  quizState.value.idx = Math.min(quizTotal.value - 1, quizState.value.idx + 1)
}
const quizSubmit = () => {
  if (!quizState.value) return
  let correct = 0
  quizState.value.resource.questions.forEach((q, i) => {
    if (quizState.value.answers[i] === q.answer) correct++
  })
  quizState.value.score = correct
  quizState.value.submitted = true
}
const quizRestart = () => {
  if (!quizState.value) return
  const r = quizState.value.resource
  const total = r.questions?.length ?? 0
  quizState.value = {
    resource: r, idx: 0, answers: new Array(total).fill(null),
    submitted: false, score: 0,
  }
}

// 通用下载（带 Toast 提示）
const triggerDownload = (filePath, fileName) => {
  if (!filePath) return
  const url = assetUrl(filePath)
  // 尝试走 a[download] 触发下载
  const a = document.createElement('a')
  a.href = url
  if (fileName) a.download = fileName
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  downloadToast.value = '下载开始，请留意浏览器下载提示'
  setTimeout(() => { downloadToast.value = '' }, 3000)
}

// 更多资料：多文件弹窗（微视频选集）
const videoListState = ref(null) // { label, files }
const openVideoList = (item) => {
  videoListState.value = { label: item.label, files: item.files }
}
const closeVideoList = () => { videoListState.value = null }
const downloadVideo = (file, name) => {
  triggerDownload(file, name + '.mp4')
}

// 更多资料按钮图标
const extraDlIcon = (id) => {
  const icons = {
    manual: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 3 H15 L19 7 V20 H6 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15 3 V7 H19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 12 H16 M9 15 H14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    lesson: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 5 H20 V19 H4 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 9 H16 M8 12 H16 M8 15 H13" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    videos: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 10 L15 12 L11 14 Z" fill="currentColor"/></svg>',
  }
  return icons[id] || ''
}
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

    <!-- ========== 法典原文下载 ========== -->
    <div class="download-bar container">
      <a
        class="download-btn"
        :href="assetUrl('/中华人民共和国生态环境法典.pdf')"
        download="中华人民共和国生态环境法典.pdf"
        @click="onDownloadClick"
      >
        <svg class="download-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>下载生态环境法典原文</span>
        <span class="download-sub">PDF · 全文 1044 条</span>
      </a>
    </div>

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

      <!-- 板块三：生态普法资源库（纵向堆叠 2 段） -->
      <section
        class="section-layer"
        :class="{ 'is-active': activeSection === 'resources' }"
        :aria-hidden="activeSection !== 'resources'"
      >
        <div
          v-for="sec in activeResSections"
          :key="sec.id"
          class="res-section"
        >
          <!-- 段标题 + 金色装饰条 -->
          <div class="res-section-header">
            <div class="res-section-title">
              <span class="res-section-no">#{{ activeResSections.indexOf(sec) + 1 }}</span>
              <h2 class="res-section-h2">{{ sec.title }}</h2>
              <span class="res-section-en">{{ sec.enTitle }}</span>
            </div>
            <p v-if="sec.sub" class="res-section-sub">{{ sec.sub }}</p>
            <svg class="res-section-deco" viewBox="0 0 300 4" width="300" height="4" aria-hidden="true">
              <line x1="0" y1="2" x2="300" y2="2" stroke="#c9a961" stroke-width="0.8" opacity="0.6"/>
              <circle cx="150" cy="2" r="2.5" fill="#c9a961"/>
            </svg>
          </div>

          <!-- 普法海报 2 列居中卡片 -->
          <div v-if="sec.id === 'posters'" class="res-grid res-grid--posters">
            <article
              v-for="r in resItemsBySection.posters"
              :key="r.id"
              class="res-card res-card--poster"
            >
              <div
                class="res-card-cover"
                @click="openPosterPreview(r)"
              >
                <img
                  v-if="r.cover"
                  class="res-card-img"
                  :src="assetUrl(r.cover)"
                  :alt="r.title"
                  loading="lazy"
                />
                <div class="res-card-cover-mask">
                  <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/>
                    <path d="M11 7 L11 17 L18 12 Z" fill="currentColor"/>
                  </svg>
                  <span>预览海报</span>
                </div>
              </div>
              <div class="res-card-body">
                <span class="res-card-type res-card-type--poster">{{ r.typeLabel }}</span>
                <h3 class="res-card-title">{{ r.title }}</h3>
                <p class="res-card-desc">{{ r.desc }}</p>
                <div class="res-card-meta">
                  <span class="res-card-source">{{ r.source }}</span>
                  <span class="res-card-format">{{ r.format }} · {{ r.size }}</span>
                </div>
                <div class="res-card-actions">
                  <button class="btn btn--ghost" @click="openPosterPreview(r)">预览</button>
                  <button
                    class="btn btn--primary"
                    @click="triggerDownload(r.file, r.title + '.' + r.format.toLowerCase())"
                  >下载</button>
                </div>
              </div>
            </article>
          </div>

          <!-- 互动题库 卡片 -->
          <div v-else-if="sec.id === 'quizzes'" class="res-grid res-grid--quiz">
            <article
              v-for="r in resItemsBySection.quizzes"
              :key="r.id"
              class="res-card res-card--quiz"
            >
              <div class="res-card-cover res-card-cover--quiz">
                <!-- 装饰：左上角问号气泡 -->
                <svg class="quiz-deco quiz-deco--bl" viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
                  <path d="M16 14 Q10 14 10 20 L10 42 Q10 48 16 48 L26 48 L34 56 L34 48 L52 48 Q58 48 58 42 L58 20 Q58 14 52 14 Z"
                        fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.35"/>
                  <path d="M26 30 Q26 24 32 24 Q38 24 38 29 Q38 33 33 34 L33 38" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
                  <circle cx="33" cy="43" r="1.8" fill="currentColor" opacity="0.5"/>
                </svg>
                <!-- 装饰：右下角对勾圆 -->
                <svg class="quiz-deco quiz-deco--tr" viewBox="0 0 60 60" width="60" height="60" aria-hidden="true">
                  <circle cx="30" cy="30" r="24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"/>
                  <path d="M20 30 L27 37 L42 22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.45"/>
                </svg>
                <div class="quiz-cover-illus">
                  <div class="quiz-cover-badge">
                    <span class="quiz-cover-num">{{ r.questions?.length ?? 0 }}</span>
                    <span class="quiz-cover-unit">道题</span>
                  </div>
                  <div class="quiz-cover-tags">
                    <span class="quiz-tag">单选 14</span>
                    <span class="quiz-tag">判断 5</span>
                  </div>
                </div>
              </div>
              <div class="res-card-body">
                <span class="res-card-type res-card-type--quiz">{{ r.typeLabel }}</span>
                <h3 class="res-card-title">{{ r.title }}</h3>
                <p class="res-card-desc">{{ r.desc }}</p>
                <div class="res-card-meta">
                  <span class="res-card-source">{{ r.source }}</span>
                  <span class="res-card-format">{{ r.format }} · {{ r.size }}</span>
                </div>
                <div class="res-card-actions">
                  <button class="btn btn--ghost" @click="openQuiz(r)">开始答题</button>
                  <button
                    class="btn btn--primary"
                    @click="triggerDownload(r.file, r.title + '.' + r.format.toLowerCase())"
                  >下载文档</button>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- 更多资料下载条 -->
        <div class="extra-downloads">
          <div class="extra-downloads-h">
            <svg viewBox="0 0 120 3" width="120" height="3" aria-hidden="true" class="extra-downloads-line">
              <line x1="0" y1="1.5" x2="120" y2="1.5" stroke="#c9a961" stroke-width="0.8" opacity="0.5"/>
            </svg>
            <span class="extra-downloads-title">更多资料下载</span>
            <svg viewBox="0 0 120 3" width="120" height="3" aria-hidden="true" class="extra-downloads-line">
              <line x1="0" y1="1.5" x2="120" y2="1.5" stroke="#c9a961" stroke-width="0.8" opacity="0.5"/>
            </svg>
          </div>
          <div class="extra-downloads-grid">
            <button
              v-for="item in extraDownloads"
              :key="item.id"
              class="extra-dl-btn"
              @click="item.files ? openVideoList(item) : triggerDownload(item.file, item.fileName)"
            >
              <span class="extra-dl-icon" v-html="extraDlIcon(item.id)" />
              <span class="extra-dl-text">
                <span class="extra-dl-label">{{ item.label }}</span>
                <span class="extra-dl-format">{{ item.format }}{{ item.files ? ' · ' + item.files.length + ' 集' : '' }}</span>
              </span>
              <svg class="extra-dl-arrow" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M9 6 L15 12 L9 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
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

  <!-- 下载提示 Toast -->
  <Transition name="toast-fade">
    <div v-if="downloadToast" class="download-toast">{{ downloadToast }}</div>
  </Transition>

  <!-- ========== 海报预览 Modal ========== -->
  <Transition name="modal-fade">
    <div
      v-if="previewModal?.kind === 'poster' && previewModal.resource"
      class="modal-mask"
      @click.self="closePreview"
    >
      <div class="modal modal--poster">
        <button class="modal-close" @click="closePreview" aria-label="关闭">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        <div class="poster-img-wrap">
          <img
            :src="assetUrl(previewModal.resource.cover)"
            :alt="previewModal.resource.title"
            class="poster-img"
          />
        </div>
        <div class="poster-footer">
          <div>
            <h3 class="poster-title">{{ previewModal.resource.title }}</h3>
            <p class="poster-meta">
              {{ previewModal.resource.source }}
              <span class="dot">·</span>
              {{ previewModal.resource.format }}
              <span class="dot">·</span>
              {{ previewModal.resource.size }}
            </p>
          </div>
          <button
            class="btn btn--primary"
            @click="triggerDownload(previewModal.resource.file, previewModal.resource.title + '.' + previewModal.resource.format.toLowerCase())"
          >下载原始文件</button>
        </div>
      </div>
    </div>
  </Transition>

  <!-- ========== 互动题库答题 Modal ========== -->
  <Transition name="modal-fade">
    <div
      v-if="quizState"
      class="modal-mask"
      @click.self="closeQuiz"
    >
      <div class="modal modal--quiz">
        <button class="modal-close" @click="closeQuiz" aria-label="关闭">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>

        <!-- 未提交：答题界面 -->
        <template v-if="!quizState.submitted">
          <div class="quiz-header">
            <h3 class="quiz-title">{{ quizState.resource.title }}</h3>
            <div class="quiz-progress">
              <div class="quiz-progress-text">第 {{ quizState.idx + 1 }} / {{ quizTotal }} 题</div>
              <div class="quiz-progress-bar">
                <div
                  class="quiz-progress-fill"
                  :style="{ width: ((quizState.idx + 1) / quizTotal * 100) + '%' }"
                />
              </div>
            </div>
          </div>

          <div class="quiz-body" v-if="currentQuizQuestion">
            <div class="quiz-stem">
              <span class="quiz-qtype" v-if="currentQuizQuestion.type === 'single'">单选</span>
              <span class="quiz-qtype quiz-qtype--judge" v-else>判断</span>
              <span class="quiz-stem-text">{{ currentQuizQuestion.stem }}</span>
            </div>

            <!-- 单选选项 -->
            <div v-if="currentQuizQuestion.type === 'single'" class="quiz-options">
              <button
                v-for="(opt, i) in currentQuizQuestion.options"
                :key="i"
                class="quiz-opt"
                :class="{ 'is-selected': quizState.answers[quizState.idx] === i }"
                @click="setQuizAnswer(i)"
              >
                <span class="quiz-opt-letter">{{ ['A', 'B', 'C', 'D'][i] }}</span>
                <span class="quiz-opt-text">{{ opt }}</span>
              </button>
            </div>

            <!-- 判断选项 -->
            <div v-else class="quiz-options quiz-options--judge">
              <button
                class="quiz-opt quiz-opt--judge"
                :class="{ 'is-selected': quizState.answers[quizState.idx] === true }"
                @click="setQuizAnswer(true)"
              >
                <span class="quiz-opt-letter">✓</span>
                <span class="quiz-opt-text">正确</span>
              </button>
              <button
                class="quiz-opt quiz-opt--judge quiz-opt--judge-f"
                :class="{ 'is-selected': quizState.answers[quizState.idx] === false }"
                @click="setQuizAnswer(false)"
              >
                <span class="quiz-opt-letter">✗</span>
                <span class="quiz-opt-text">错误</span>
              </button>
            </div>
          </div>

          <div class="quiz-footer">
            <button
              class="btn btn--ghost"
              :disabled="quizState.idx === 0"
              @click="quizPrev"
            >上一题</button>
            <button
              v-if="quizState.idx < quizTotal - 1"
              class="btn btn--primary"
              :disabled="quizState.answers[quizState.idx] === null"
              @click="quizNext"
            >下一题</button>
            <button
              v-else
              class="btn btn--primary"
              :disabled="quizState.answers.includes(null)"
              @click="quizSubmit"
            >提交答卷</button>
          </div>
        </template>

        <!-- 提交后：结果界面 -->
        <template v-else>
          <div class="quiz-result">
            <div class="quiz-score">
              <div class="quiz-score-num">{{ quizState.score }}<span class="quiz-score-total">/{{ quizTotal }}</span></div>
              <div class="quiz-score-label">
                {{
                  quizState.score === quizTotal ? '满分！🏆 环保达人' :
                  quizState.score >= quizTotal * 0.8 ? '优秀 🌟 生态文明标兵' :
                  quizState.score >= quizTotal * 0.6 ? '及格 🌱 继续加油' :
                  '未及格 💪 再接再厉'
                }}
              </div>
            </div>
            <div class="quiz-actions">
              <button class="btn btn--ghost" @click="quizRestart">重新答题</button>
              <button
                class="btn btn--primary"
                @click="triggerDownload(quizState.resource.file, quizState.resource.title + '.' + quizState.resource.format.toLowerCase())"
              >下载题库文档</button>
            </div>
            <div class="quiz-review">
              <h4 class="quiz-review-h">答题详情</h4>
              <div
                v-for="(q, i) in quizState.resource.questions"
                :key="i"
                class="quiz-review-item"
                :class="{ 'is-correct': quizState.answers[i] === q.answer, 'is-wrong': quizState.answers[i] !== q.answer }"
              >
                <div class="quiz-review-head">
                  <span class="quiz-review-no">{{ i + 1 }}.</span>
                  <span class="quiz-review-stem">{{ q.stem }}</span>
                  <span
                    class="quiz-review-badge"
                  >{{ quizState.answers[i] === q.answer ? '正确' : '错误' }}</span>
                </div>
                <div class="quiz-review-ans" v-if="quizState.answers[i] !== q.answer">
                  <span>您的答案：
                    <strong>
                      {{
                        q.type === 'single'
                          ? (quizState.answers[i] == null ? '未作答' : ['A', 'B', 'C', 'D'][quizState.answers[i]])
                          : (quizState.answers[i] == null ? '未作答' : (quizState.answers[i] ? '正确' : '错误'))
                      }}
                    </strong>
                  </span>
                  <span class="quiz-review-ans-split"></span>
                  <span>正确答案：
                    <strong>
                      {{ q.type === 'single' ? ['A', 'B', 'C', 'D'][q.answer] : (q.answer ? '正确' : '错误') }}
                    </strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </Transition>

  <!-- ========== 微视频选集下载 Modal ========== -->
  <Transition name="modal-fade">
    <div
      v-if="videoListState"
      class="modal-mask"
      @click.self="closeVideoList"
    >
      <div class="modal modal--video-list">
        <button class="modal-close" @click="closeVideoList" aria-label="关闭">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        <div class="video-list-header">
          <h3 class="video-list-title">{{ videoListState.label }} · 选集下载</h3>
          <p class="video-list-sub">共 {{ videoListState.files.length }} 集，点击任一集数即可下载对应文件</p>
        </div>
        <div class="video-list-body">
          <button
            v-for="(f, i) in videoListState.files"
            :key="i"
            class="video-list-item"
            @click="downloadVideo(f.file, f.name)"
          >
            <span class="video-list-no">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="video-list-name">{{ f.name }}</span>
            <span class="video-list-dl">下载</span>
          </button>
        </div>
      </div>
    </div>
  </Transition>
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

// ========== 资源库：纵向堆叠 + 卡片 ==========
.res-section {
  margin-bottom: $spacing-2xl;

  &:last-child {
    margin-bottom: $spacing-xl;
  }
}

.res-section-header {
  text-align: center;
  margin-bottom: $spacing-2xl;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-sm;
}

.res-section-title {
  display: flex;
  align-items: baseline;
  gap: $spacing-sm;
}

.res-section-no {
  font-size: $font-size-sm;
  color: $color-gold;
  font-weight: 700;
  letter-spacing: 2px;
}

.res-section-h2 {
  font-family: $font-serif;
  font-size: 28px;
  color: $color-primary-dark;
  letter-spacing: 3px;
  margin: 0;
}

.res-section-en {
  font-size: $font-size-xs;
  color: $color-text-light;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.res-section-sub {
  max-width: 640px;
  margin: 0;
  font-size: $font-size-sm;
  color: $color-text-regular;
  line-height: 1.8;
}

.res-section-deco {
  margin-top: $spacing-xs;
}

.res-grid {
  display: grid;
  gap: $spacing-lg;

  // 海报段：2 列居中，卡片更大
  &.res-grid--posters {
    grid-template-columns: repeat(2, minmax(0, 500px));
    justify-content: center;
    gap: $spacing-xl;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      max-width: 500px;
      margin: 0 auto;
    }
  }

  // 题库段：单列居中，宽卡片
  &.res-grid--quiz {
    grid-template-columns: minmax(0, 560px);
    justify-content: center;
  }

  &.res-grid--cards {
    grid-template-columns: repeat(3, 1fr);

    @media (max-width: 1024px) {
      grid-template-columns: repeat(2, 1fr);
    }
    @include mixins.mobile-only {
      grid-template-columns: 1fr;
    }
  }
}

.res-card {
  display: flex;
  flex-direction: column;
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  overflow: hidden;
  transition: all $transition-base;

  &:hover {
    border-color: rgba(201, 169, 97, 0.5);
    box-shadow: $shadow-sm;
    transform: translateY(-2px);
  }
}

.res-card-cover {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  cursor: pointer;
  background: #f0ece0;

  .res-card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  .res-card-cover-mask {
    position: absolute;
    inset: 0;
    background: rgba(45, 90, 61, 0.55);
    color: #fff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: $spacing-xs;
    opacity: 0;
    transition: opacity 0.3s ease;
    font-size: $font-size-sm;
    font-weight: 500;
    letter-spacing: 1px;
  }

  &:hover {
    .res-card-img { transform: scale(1.05); }
    .res-card-cover-mask { opacity: 1; }
  }
}

.res-card-cover--quiz {
  aspect-ratio: 16 / 9;
  cursor: default;
  background: linear-gradient(135deg, #2d5a3d 0%, #1a3c2e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;

  // 细网格底纹
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(201, 169, 97, 0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201, 169, 97, 0.06) 1px, transparent 1px);
    background-size: 24px 24px;
    pointer-events: none;
  }

  // 装饰 SVG
  .quiz-deco {
    position: absolute;
    color: $color-gold;

    &--bl {
      bottom: -8px;
      left: -4px;
      opacity: 0.5;
    }
    &--tr {
      top: -6px;
      right: -4px;
      opacity: 0.4;
      color: #5a9b6e;
    }
  }

  .quiz-cover-illus {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $spacing-sm;
  }

  .quiz-cover-badge {
    display: flex;
    align-items: baseline;
    gap: 6px;
    color: $color-gold;

    .quiz-cover-num {
      font-family: $font-serif;
      font-size: 52px;
      line-height: 1;
      font-weight: 700;
      letter-spacing: 2px;
      text-shadow: 0 2px 12px rgba(201, 169, 97, 0.3);
    }
    .quiz-cover-unit {
      font-size: $font-size-sm;
      letter-spacing: 2px;
      opacity: 0.8;
    }
  }

  .quiz-cover-tags {
    display: flex;
    gap: $spacing-xs;
  }

  .quiz-tag {
    padding: 3px 12px;
    font-size: $font-size-xs;
    letter-spacing: 1px;
    border-radius: 999px;
    background: rgba(201, 169, 97, 0.12);
    border: 1px solid rgba(201, 169, 97, 0.25);
    color: rgba(201, 169, 97, 0.9);
  }
}

.res-card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: $spacing-md $spacing-md $spacing-md;
  gap: 8px;
}

.res-card-type {
  display: inline-flex;
  align-self: flex-start;
  padding: 2px 10px;
  font-size: $font-size-xs;
  letter-spacing: 1px;
  font-weight: 600;
  border-radius: 999px;

  &--poster {
    background: rgba(90, 155, 110, 0.12);
    color: #3d7a51;
  }
  &--quiz {
    background: rgba(201, 169, 97, 0.15);
    color: $color-gold;
  }
}

.res-card-title {
  font-size: $font-size-base;
  font-family: $font-serif;
  color: $color-primary-dark;
  letter-spacing: 0.5px;
  line-height: 1.5;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.res-card-desc {
  font-size: $font-size-sm;
  color: $color-text-regular;
  line-height: 1.8;
  margin: 0;
  text-align: justify;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.res-card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: $spacing-xs;
  padding-bottom: $spacing-xs;
  border-top: 1px dashed $color-border-light;
  font-size: $font-size-xs;

  .res-card-source {
    color: $color-text-light;
  }
  .res-card-format {
    color: $color-primary;
    font-weight: 600;
    letter-spacing: 0.5px;
  }
}

.res-card-actions {
  display: flex;
  gap: $spacing-sm;
}

// 通用按钮
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: $font-size-sm;
  font-weight: 500;
  border-radius: $radius-sm;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all $transition-base;
  letter-spacing: 0.5px;
  font-family: inherit;

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: none !important;
  }

  &--ghost {
    background: transparent;
    color: $color-primary;
    border-color: rgba(45, 90, 61, 0.35);

    &:hover:not(:disabled) {
      background: rgba(45, 90, 61, 0.08);
      border-color: $color-primary;
    }
  }

  &--primary {
    background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 100%);
    color: $color-text-on-dark;
    box-shadow: 0 2px 8px rgba(45, 90, 61, 0.25);

    &:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 14px rgba(45, 90, 61, 0.35);
    }
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }
}

// ========== Modal 遮罩 ==========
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

.modal {
  position: relative;
  background: $color-bg-white;
  border-radius: $radius-md;
  box-shadow: $shadow-lg;
  max-width: 100%;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 10;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: rgba(45, 90, 61, 0.1);
  color: $color-primary-dark;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all $transition-base;

  &:hover {
    background: $color-primary;
    color: #fff;
  }
}

// ---- 海报预览 Modal ----
.modal--poster {
  width: min(820px, 100%);
}

.poster-img-wrap {
  background: #f5f1e4;
  padding: $spacing-lg;
  overflow: auto;
  max-height: calc(90vh - 100px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.poster-img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  border-radius: $radius-sm;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
}

.poster-footer {
  padding: $spacing-md $spacing-lg;
  border-top: 1px solid $color-border-light;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-md;
}

.poster-title {
  font-family: $font-serif;
  font-size: $font-size-base;
  color: $color-primary-dark;
  margin: 0 0 2px;
  letter-spacing: 1px;
}

.poster-meta {
  font-size: $font-size-xs;
  color: $color-text-light;
  margin: 0;

  .dot {
    margin: 0 6px;
    opacity: 0.5;
  }
}

// ---- 互动题库答题 Modal ----
.modal--quiz {
  width: min(640px, 100%);
  max-height: 90vh;
}

.quiz-header {
  padding: $spacing-lg $spacing-xl 0;
  border-bottom: 1px solid $color-border-light;
}

.quiz-title {
  font-family: $font-serif;
  font-size: $font-size-lg;
  color: $color-primary-dark;
  letter-spacing: 2px;
  margin: 0 0 $spacing-md;
}

.quiz-progress {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-bottom: $spacing-md;
}

.quiz-progress-text {
  font-size: $font-size-xs;
  color: $color-text-light;
  letter-spacing: 1px;
}

.quiz-progress-bar {
  height: 4px;
  background: rgba(201, 169, 97, 0.15);
  border-radius: 999px;
  overflow: hidden;
}

.quiz-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, $color-primary-dark, $color-gold);
  border-radius: 999px;
  transition: width 0.3s ease;
}

.quiz-body {
  padding: $spacing-xl;
  overflow-y: auto;
  flex: 1;
}

.quiz-stem {
  display: flex;
  align-items: flex-start;
  gap: $spacing-xs;
  margin-bottom: $spacing-lg;
}

.quiz-qtype {
  flex-shrink: 0;
  padding: 2px 10px;
  font-size: $font-size-xs;
  border-radius: 4px;
  letter-spacing: 1px;
  font-weight: 600;
  background: rgba(90, 155, 110, 0.12);
  color: #3d7a51;

  &--judge {
    background: rgba(201, 169, 97, 0.15);
    color: $color-gold;
  }
}

.quiz-stem-text {
  font-size: $font-size-base;
  color: $color-text;
  line-height: 1.8;
  font-weight: 500;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;

  &--judge {
    flex-direction: row;
    gap: $spacing-md;

    .quiz-opt--judge {
      flex: 1;
      justify-content: center;
    }
    .quiz-opt--judge-f {
      .is-selected & {
        border-color: #c25d4a;
        background: rgba(194, 93, 74, 0.08);
        color: #c25d4a;
      }
    }
  }
}

.quiz-opt {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: 10px 14px;
  background: #faf8f0;
  border: 1.5px solid $color-border-light;
  border-radius: $radius-sm;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  font-size: $font-size-sm;
  color: $color-text-regular;
  transition: all $transition-base;

  &:hover {
    border-color: rgba(90, 155, 110, 0.4);
    background: #f5f7ee;
  }

  &.is-selected {
    border-color: $color-primary;
    background: rgba(45, 90, 61, 0.08);
    color: $color-primary-dark;
    font-weight: 500;
  }
}

.quiz-opt-letter {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(201, 169, 97, 0.15);
  color: $color-gold;
  font-weight: 700;
  font-size: $font-size-xs;

  .is-selected & {
    background: $color-primary;
    color: #fff;
  }
}

.quiz-opt-text { flex: 1; line-height: 1.6; }

.quiz-footer {
  padding: $spacing-md $spacing-xl;
  border-top: 1px solid $color-border-light;
  display: flex;
  justify-content: space-between;
  gap: $spacing-md;
  background: #fafaf5;
}

// ---- 答题结果页 ----
.quiz-result {
  padding: $spacing-2xl $spacing-xl;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow-y: auto;
  max-height: 90vh;
}

.quiz-score {
  text-align: center;
  margin-bottom: $spacing-lg;
}

.quiz-score-num {
  font-family: $font-serif;
  font-size: 64px;
  line-height: 1;
  color: $color-primary-dark;
  letter-spacing: 2px;
  margin-bottom: $spacing-xs;

  .quiz-score-total {
    font-size: 28px;
    color: $color-text-light;
  }
}

.quiz-score-label {
  font-size: $font-size-base;
  color: $color-gold;
  font-weight: 500;
  letter-spacing: 2px;
}

.quiz-actions {
  display: flex;
  gap: $spacing-md;
  margin-bottom: $spacing-xl;
}

.quiz-review {
  width: 100%;
  border-top: 1px dashed $color-border-light;
  padding-top: $spacing-lg;
}

.quiz-review-h {
  font-family: $font-serif;
  font-size: $font-size-base;
  color: $color-primary-dark;
  letter-spacing: 2px;
  margin: 0 0 $spacing-md;
}

.quiz-review-item {
  padding: $spacing-sm $spacing-md;
  margin-bottom: $spacing-xs;
  border-radius: $radius-sm;
  border-left: 3px solid transparent;

  &.is-correct {
    background: rgba(90, 155, 110, 0.06);
    border-left-color: #5a9b6e;
  }
  &.is-wrong {
    background: rgba(194, 93, 74, 0.05);
    border-left-color: #c25d4a;
  }
}

.quiz-review-head {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: $font-size-sm;
  line-height: 1.7;
  color: $color-text-regular;
}

.quiz-review-no {
  color: $color-text-light;
  flex-shrink: 0;
}

.quiz-review-stem {
  flex: 1;
}

.quiz-review-badge {
  flex-shrink: 0;
  padding: 1px 8px;
  font-size: $font-size-xs;
  border-radius: 999px;
  font-weight: 600;

  .is-correct & {
    background: rgba(90, 155, 110, 0.15);
    color: #3d7a51;
  }
  .is-wrong & {
    background: rgba(194, 93, 74, 0.15);
    color: #c25d4a;
  }
}

.quiz-review-ans {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: $spacing-sm $spacing-md;
  margin-top: 4px;
  margin-left: 28px;
  font-size: $font-size-xs;
  color: $color-text-light;
  line-height: 1.6;

  strong { color: $color-text; }

  &-split {
    width: 1px;
    height: 12px;
    background: $color-border-light;
  }
}

// ========== 更多资料下载条 ==========
.extra-downloads {
  margin-top: $spacing-2xl;
  padding-top: $spacing-xl;
  border-top: 1px dashed $color-border-light;
}

.extra-downloads-h {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
}

.extra-downloads-line {
  flex-shrink: 0;
}

.extra-downloads-title {
  font-family: $font-serif;
  font-size: $font-size-lg;
  color: $color-primary-dark;
  letter-spacing: 3px;
  white-space: nowrap;
}

.extra-downloads-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: $spacing-md;

  @include mixins.mobile-only {
    flex-direction: column;
    align-items: stretch;
  }
}

.extra-dl-btn {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  padding: 12px 20px;
  background: $color-bg-white;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  cursor: pointer;
  font-family: inherit;
  transition: all $transition-base;
  min-width: 200px;

  &:hover {
    border-color: $color-primary;
    background: rgba(45, 90, 61, 0.04);
    transform: translateY(-1px);
    box-shadow: $shadow-sm;

    .extra-dl-arrow {
      color: $color-primary;
      transform: translateX(3px);
    }
  }
}

.extra-dl-icon {
  flex-shrink: 0;
  color: $color-gold;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.extra-dl-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}

.extra-dl-label {
  font-size: $font-size-base;
  font-family: $font-serif;
  color: $color-primary-dark;
  letter-spacing: 1px;
}

.extra-dl-format {
  font-size: $font-size-xs;
  color: $color-text-light;
  letter-spacing: 0.5px;
}

.extra-dl-arrow {
  flex-shrink: 0;
  color: $color-text-light;
  transition: all $transition-base;
}

// ---- 视频选集 Modal ----
.modal--video-list {
  width: min(560px, 100%);
  max-height: 80vh;
}

.video-list-header {
  padding: $spacing-lg $spacing-xl $spacing-md;
  border-bottom: 1px solid $color-border-light;
}

.video-list-title {
  font-family: $font-serif;
  font-size: $font-size-lg;
  color: $color-primary-dark;
  letter-spacing: 2px;
  margin: 0 0 4px;
}

.video-list-sub {
  font-size: $font-size-xs;
  color: $color-text-light;
  margin: 0;
}

.video-list-body {
  padding: $spacing-sm $spacing-lg $spacing-lg;
  overflow-y: auto;
  max-height: calc(80vh - 100px);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.video-list-item {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: 10px $spacing-sm;
  background: transparent;
  border: 1px solid transparent;
  border-radius: $radius-sm;
  cursor: pointer;
  font-family: inherit;
  font-size: $font-size-sm;
  color: $color-text-regular;
  transition: all $transition-base;
  text-align: left;

  &:hover {
    background: rgba(45, 90, 61, 0.06);
    border-color: rgba(45, 90, 61, 0.15);
    color: $color-primary-dark;
  }
}

.video-list-no {
  flex-shrink: 0;
  width: 28px;
  font-family: $font-serif;
  font-size: $font-size-base;
  font-weight: 700;
  color: $color-gold;
  letter-spacing: 1px;
}

.video-list-name {
  flex: 1;
  line-height: 1.5;
}

.video-list-dl {
  flex-shrink: 0;
  padding: 2px 10px;
  font-size: $font-size-xs;
  font-weight: 600;
  border-radius: 999px;
  background: rgba(201, 169, 97, 0.12);
  color: $color-gold;
  letter-spacing: 1px;
}

// ---- Modal 过渡 ----
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;

  .modal {
    transition: transform 0.25s ease, opacity 0.25s ease;
  }
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;

  .modal {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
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

// ========== 下载按钮 ==========
.download-bar {
  display: flex;
  justify-content: center;
  padding: $spacing-sm $spacing-md $spacing-lg;
}

.download-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 28px;
  background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 100%);
  color: $color-text-on-dark;
  font-size: $font-size-sm;
  font-weight: 500;
  letter-spacing: 0.5px;
  border-radius: $radius-sm;
  text-decoration: none;
  white-space: nowrap;
  transition: all $transition-base;
  box-shadow: 0 2px 8px rgba(45, 90, 61, 0.25);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 14px rgba(45, 90, 61, 0.35);
  }

  &:active {
    transform: translateY(0);
  }
}

.download-icon {
  flex-shrink: 0;
}

.download-sub {
  font-size: $font-size-xs;
  opacity: 0.75;
  padding-left: 4px;
  border-left: 1px solid rgba(255, 255, 255, 0.3);
  margin-left: 2px;
  padding-left: 10px;
}

// 下载提示 Toast
.download-toast {
  position: fixed;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  padding: 10px 24px;
  background: rgba(45, 90, 61, 0.95);
  color: #fff;
  font-size: $font-size-sm;
  border-radius: $radius-sm;
  box-shadow: $shadow-md;
  z-index: 999;
  pointer-events: none;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(10px);
}

// 响应式
@media (max-width: 768px) {
  .download-bar {
    padding: $spacing-sm;
  }

  .download-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
