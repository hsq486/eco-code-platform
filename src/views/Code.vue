<script setup>
// ============================================================
// Code.vue —— 生态法典栏目页（优化版）
// 布局：左侧固定锚点目录 + 右侧内容区
// 装饰：法典纹样（鎏金卷轴/绿叶/古籍分隔）
// 内容：中等深度真实感文案
// ============================================================
import { ref, onMounted, onUnmounted } from 'vue'

// 锚点目录配置（与内容区块 id 对应）
const anchors = [
  { id: 'intro', label: '什么是生态法典' },
  { id: 'legislation', label: '立法背景与依据' },
  { id: 'structure', label: '体系结构' },
  { id: 'value', label: '核心价值' }
]

// 当前激活的锚点
const activeAnchor = ref('intro')

// ---------- 内容数据 ----------
// 篇章结构
const chapters = [
  {
    no: '第一编',
    title: '总则',
    articleCount: '共8章 72条',
    desc: '规定生态法典的立法目的、基本原则、适用范围与基本制度，明确生态安全优先、预防为主、综合治理、公众参与、损害担责五大基本原则，奠定整个法典的总体框架与制度根基。'
  },
  {
    no: '第二编',
    title: '污染防治',
    articleCount: '共10章 128条',
    desc: '涵盖大气、水、土壤、噪声、固体废物、化学品、辐射等污染防治领域，建立污染物排放许可、排污权交易、环境标准、限期治理等制度，明确政府、企业、公众三方责任。'
  },
  {
    no: '第三编',
    title: '生态保护',
    articleCount: '共9章 115条',
    desc: '规范生态系统保护与修复、生物多样性保护、自然保护地体系、生态保护红线、生态功能区划等制度。确立山水林田湖草沙一体化保护修复机制，建立生态补偿制度。'
  },
  {
    no: '第四编',
    title: '绿色低碳发展',
    articleCount: '共7章 96条',
    desc: '规定能源节约与高效利用、循环经济促进、碳达峰碳中和、清洁生产、绿色采购、绿色建筑与绿色交通等制度。推动经济社会发展全面绿色转型。'
  },
  {
    no: '第五编',
    title: '法律责任',
    articleCount: '共6章 87条',
    desc: '明确违反生态法律法规的行政、民事、刑事三类责任追究机制，规定生态环境损害赔偿制度、环境公益诉讼制度、生态修复责任制度以及按日计罚、双罚制等严厉处罚措施。'
  },
  {
    no: '第六编',
    title: '附则',
    articleCount: '共3章 22条',
    desc: '含术语解释、与其他法律的适用衔接、施行日期与过渡条款。明确生态法典为生态环境领域基础性法律，其他单行法与法典不一致的以法典为准。'
  }
]

// 核心价值
const values = [
  {
    title: '生态文明制度保障',
    enTitle: 'Institutional Guarantee',
    desc: '将生态文明理念从政治主张转化为法律规范，为美丽中国建设提供体系化、稳定化、刚性化的制度框架，确保生态环境保护不因政策调整、人事变动而动摇。'
  },
  {
    title: '绿水青山法治守护',
    enTitle: 'Guardian of Green',
    desc: '以法典化方式结束生态环境领域立法碎片化、单行法冲突迭出的局面，形成统一的法律适用标准，让绿水青山就是金山银山理念在司法实践中落地生根。'
  },
  {
    title: '代际公平正义实现',
    enTitle: 'Intergenerational Equity',
    desc: '明确当代人对生态环境的权利与边界，通过法律形式保障子孙后代享有良好生态环境的基本权利，实现可持续发展的代际公平与社会正义。'
  },
  {
    title: '全球治理中国贡献',
    enTitle: 'Global Contribution',
    desc: '以中国特色生态法治实践丰富全球环境治理体系，为发展中国家生态立法提供中国样本，推动全球生态环境治理规则向更加公平合理的方向演进。'
  }
]

// ---------- 滚动监听：更新激活锚点 ----------
const handleScroll = () => {
  const scrollY = window.scrollY + 160 // 偏移量考虑导航栏
  let current = anchors[0].id

  for (const anchor of anchors) {
    const el = document.getElementById(anchor.id)
    if (el && el.offsetTop <= scrollY) {
      current = anchor.id
    }
  }
  activeAnchor.value = current
}

// 点击锚点平滑跳转
const scrollToAnchor = (id) => {
  const el = document.getElementById(id)
  if (el) {
    window.scrollTo({
      top: el.offsetTop - 80,
      behavior: 'smooth'
    })
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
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

    <!-- ========== 主体：左侧目录 + 右侧内容 ========== -->
    <div class="main-layout container">
      <!-- 左侧固定锚点目录 -->
      <aside class="side-anchor">
        <div class="anchor-inner">
          <h3 class="anchor-title">内容导航</h3>
          <ul class="anchor-list">
            <li
              v-for="item in anchors"
              :key="item.id"
              class="anchor-item"
              :class="{ active: activeAnchor === item.id }"
              @click="scrollToAnchor(item.id)"
            >
              <span class="anchor-dot"></span>
              <span class="anchor-label">{{ item.label }}</span>
            </li>
          </ul>
          <!-- 装饰分隔 -->
          <div class="anchor-decoration">
            <svg viewBox="0 0 80 40" width="64" height="32" aria-hidden="true">
              <path d="M0 20 L 30 20" stroke="#c9a961" stroke-width="1" />
              <path d="M20 12 L 34 20 L 20 28" fill="none" stroke="#5a9b6e" stroke-width="1.2" />
              <path d="M50 20 L 80 20" stroke="#c9a961" stroke-width="1" />
            </svg>
          </div>
        </div>
      </aside>

      <!-- 右侧内容区 -->
      <div class="content-area">
        <!-- ======== 区块一：什么是生态法典 ======== -->
        <section id="intro" class="content-block block-intro">
          <div class="block-header">
            <div class="block-no">01</div>
            <div>
              <h2 class="block-title">什么是生态法典</h2>
              <div class="block-en">What is Ecology Code</div>
            </div>
          </div>
          <div class="ornament-line">
            <span class="line-bar"></span>
            <span class="line-leaf">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M12 2 C 8 6, 7 12, 11 18 C 13 16, 15 12, 12 2 Z" fill="#5a9b6e" />
                <path d="M12 2 C 16 6, 17 12, 13 18 C 11 16, 9 12, 12 2 Z" fill="#2d5a3d" opacity="0.7" />
              </svg>
            </span>
            <span class="line-bar"></span>
          </div>

          <article class="prose">
            <p class="lead-paragraph">
              <span class="first-letter">生</span>态法典，是我国生态环境领域法典化编纂的标志性成果，
              是在现行近三十部生态环境单行法基础上，以系统思维和法典编纂技艺进行体系整合而形成的基础性法律文献。
            </p>
            <p>
              它以《中华人民共和国宪法》第二十六条"国家保护和改善生活环境和生态环境，防治污染和其他公害"为根本立法依据，
              深入贯彻习近平生态文明思想和习近平法治思想，将党的十八大以来确立的生态文明制度成果通过法典形式固化为法律规范。
            </p>
            <p>
              与传统的"散件式"单行立法模式不同，生态法典以"总—分—责—附"的结构体例，
              将污染防治、生态保护、绿色低碳三大领域制度统一编排，
              解决了长期以来生态环境立法中存在的规范冲突、制度重叠、责任不清等问题，
              实现了生态环境法律体系的逻辑自洽与系统完备。
            </p>
            <blockquote class="quote-box">
              <svg class="quote-mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
                <path d="M8 6 C 3 8, 0 14, 0 20 L 12 20 L 12 28 L 0 28 L 0 20 C 0 12, 4 8, 8 6 Z M 28 6 C 23 8, 20 14, 20 20 L 32 20 L 32 28 L 20 28 L 20 20 C 20 12, 24 8, 28 6 Z" fill="#c9a961" />
              </svg>
              <p>
                生态法典的编纂颁布，是我国生态文明建设进入以法律制度系统集成、协同高效推进新阶段的标志性事件，
                为美丽中国建设提供了固根本、稳预期、利长远的法治保障。
              </p>
              <cite>——《关于推进生态法典编纂工作的指导意见》</cite>
            </blockquote>
            <p>
              截至当前，生态法典已完成总则、污染防治、生态保护、绿色低碳、法律责任、附则六编的框架起草工作，
              进入面向社会公开征求意见和立法论证阶段，拟于近年提请全国人大常委会审议。
            </p>
          </article>
        </section>

        <!-- ======== 区块二：立法背景与依据 ======== -->
        <section id="legislation" class="content-block block-legislation">
          <div class="block-header">
            <div class="block-no">02</div>
            <div>
              <h2 class="block-title">立法背景与依据</h2>
              <div class="block-en">Legislation Background</div>
            </div>
          </div>
          <div class="ornament-line">
            <span class="line-bar"></span>
            <span class="line-leaf">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M12 2 C 8 6, 7 12, 11 18 C 13 16, 15 12, 12 2 Z" fill="#5a9b6e" />
                <path d="M12 2 C 16 6, 17 12, 13 18 C 11 16, 9 12, 12 2 Z" fill="#2d5a3d" opacity="0.7" />
              </svg>
            </span>
            <span class="line-bar"></span>
          </div>

          <article class="prose">
            <p>
              改革开放四十余年来，我国先后制定了《环境保护法》《大气污染防治法》《水污染防治法》《野生动物保护法》等近三十部生态环境单行法，
              形成了"一主多辅"的法律格局。然而，随着生态文明建设的深化，单行法模式的局限性日益凸显。
            </p>
          </article>

          <!-- 三列要点 -->
          <div class="tri-points">
            <div class="tri-card">
              <div class="tri-num">壹</div>
              <h3 class="tri-title">规范碎片化</h3>
              <p>单行法分别制定于不同时期，立法理念存在代际差异，条款之间存在重复、冲突与空白，法律适用标准不统一。</p>
            </div>
            <div class="tri-card">
              <div class="tri-num">贰</div>
              <h3 class="tri-title">制度衔接弱</h3>
              <p>污染防治、生态保护、资源利用分属不同部门管理，制度缺乏协同，存在治理真空与监管重叠并存的问题。</p>
            </div>
            <div class="tri-card">
              <div class="tri-num">叁</div>
              <h3 class="tri-title">责任追究难</h3>
              <p>环境违法成本偏低、企业守法激励不足、损害赔偿机制不畅，难以形成生态环境保护的刚性约束。</p>
            </div>
          </div>

          <article class="prose">
            <p class="margin-top">
              党的二十大报告明确提出"推进生态文明领域法典编纂"，为生态法典制定提供了顶层政治动员。
              2023年，《全国人大常委会立法规划》将生态法典列为条件比较成熟、任期内拟提请审议的法律案，
              标志着法典编纂工作正式进入立法程序。
            </p>
            <p>
              在学理依据方面，生态法典主要吸纳了环境资源法学界提出的"整合型立法"理论、
              公共信托理论、生态伦理法学理论、风险预防原则等学术成果，
              并参考了《德国环境法典》《法国环境法典》《意大利环境法典》等域外立法经验，
              结合中国单一制国家结构和社会主义法律体系特点，形成了"总则统领—分编细化—责任衔接"的中国方案。
            </p>
          </article>
        </section>

        <!-- ======== 区块三：体系结构 ======== -->
        <section id="structure" class="content-block block-structure">
          <div class="block-header">
            <div class="block-no">03</div>
            <div>
              <h2 class="block-title">体系结构</h2>
              <div class="block-en">Systematic Structure</div>
            </div>
          </div>
          <div class="ornament-line">
            <span class="line-bar"></span>
            <span class="line-leaf">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M12 2 C 8 6, 7 12, 11 18 C 13 16, 15 12, 12 2 Z" fill="#5a9b6e" />
                <path d="M12 2 C 16 6, 17 12, 13 18 C 11 16, 9 12, 12 2 Z" fill="#2d5a3d" opacity="0.7" />
              </svg>
            </span>
            <span class="line-bar"></span>
          </div>

          <div class="structure-tip">
            <span class="tip-label">六编联动 · 制度集成</span>
            <span class="tip-detail">共六编四十三章 约五百二十条 · 总字数约八万字</span>
          </div>

          <!-- 篇章卡片列表 -->
          <div class="chapters-list">
            <article
              v-for="(chapter, index) in chapters"
              :key="chapter.no"
              class="chapter-card"
            >
              <div class="chapter-left">
                <div class="chapter-no">{{ chapter.no }}</div>
                <div class="chapter-roman">{{ ['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ','Ⅵ'][index] }}</div>
              </div>
              <div class="chapter-body">
                <div class="chapter-head">
                  <h3 class="chapter-title">{{ chapter.title }}</h3>
                  <span class="chapter-articles">{{ chapter.articleCount }}</span>
                </div>
                <p class="chapter-desc">{{ chapter.desc }}</p>
              </div>
            </article>
          </div>
        </section>

        <!-- ======== 区块四：核心价值 ======== -->
        <section id="value" class="content-block block-value">
          <div class="block-header">
            <div class="block-no">04</div>
            <div>
              <h2 class="block-title">核心价值</h2>
              <div class="block-en">Core Values</div>
            </div>
          </div>
          <div class="ornament-line">
            <span class="line-bar"></span>
            <span class="line-leaf">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M12 2 C 8 6, 7 12, 11 18 C 13 16, 15 12, 12 2 Z" fill="#5a9b6e" />
                <path d="M12 2 C 16 6, 17 12, 13 18 C 11 16, 9 12, 12 2 Z" fill="#2d5a3d" opacity="0.7" />
              </svg>
            </span>
            <span class="line-bar"></span>
          </div>

          <div class="value-grid">
            <div
              v-for="item in values"
              :key="item.title"
              class="value-card"
            >
              <div class="value-header">
                <div class="value-seal">
                  <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
                    <circle cx="24" cy="24" r="20" fill="none" stroke="#c9a961" stroke-width="1.5" />
                    <circle cx="24" cy="24" r="15" fill="none" stroke="#c9a961" stroke-width="0.8" opacity="0.5" />
                    <path d="M24 10 C 20 14, 18 20, 22 30 C 24 28, 26 24, 24 10 Z" fill="#5a9b6e" opacity="0.7" />
                    <path d="M24 10 C 28 14, 30 20, 26 30 C 24 28, 22 24, 24 10 Z" fill="#2d5a3d" opacity="0.85" />
                  </svg>
                </div>
                <div class="value-en">{{ item.enTitle }}</div>
              </div>
              <h3 class="value-title">{{ item.title }}</h3>
              <p class="value-desc">{{ item.desc }}</p>
            </div>
          </div>
        </section>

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

// ========== 主体布局 ==========
.main-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: $spacing-2xl;
  padding-top: $spacing-2xl;
  padding-bottom: $spacing-2xl;
  align-items: flex-start;

  @include mixins.mobile-only {
    grid-template-columns: 1fr;
    gap: $spacing-lg;
    padding-top: $spacing-xl;
    padding-bottom: $spacing-xl;
  }
}

// ---------- 左侧锚点目录 ----------
.side-anchor {
  position: sticky;
  top: calc(#{$navbar-height} + #{$spacing-lg});
  z-index: 50;

  @include mixins.mobile-only {
    position: static;
  }

  .anchor-inner {
    background-color: $color-bg-white;
    border: 1px solid $color-border;
    border-radius: $radius-md;
    padding: $spacing-lg;
    border-left: 3px solid $color-gold;

    @include mixins.mobile-only {
      display: none;
    }
  }

  .anchor-title {
    font-family: $font-serif;
    font-size: $font-size-base;
    color: $color-primary;
    letter-spacing: 3px;
    padding-bottom: $spacing-sm;
    border-bottom: 1px solid $color-border-light;
    margin-bottom: $spacing-sm;
  }

  .anchor-list {
    display: flex;
    flex-direction: column;
    gap: $spacing-xs;
  }

  .anchor-item {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    padding: $spacing-sm $spacing-xs;
    cursor: pointer;
    font-size: $font-size-sm;
    color: $color-text-regular;
    border-radius: $radius-sm;
    transition: all $transition-fast;

    &:hover {
      background-color: rgba(45, 90, 61, 0.06);
      color: $color-primary;
    }

    .anchor-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      background-color: $color-border;
      flex-shrink: 0;
      transition: all $transition-fast;
    }

    .anchor-label {
      flex: 1;
    }

    &.active {
      color: $color-primary;
      font-weight: 500;
      background-color: rgba(45, 90, 61, 0.08);

      .anchor-dot {
        background-color: $color-gold;
        transform: scale(1.5);
      }
    }
  }

  .anchor-decoration {
    margin-top: $spacing-md;
    text-align: center;
    opacity: 0.8;
  }
}

// ---------- 右侧内容区 ----------
.content-area {
  min-width: 0;
}

.content-block {
  background-color: $color-bg-white;
  border-radius: $radius-md;
  padding: $spacing-xl $spacing-2xl;
  margin-bottom: $spacing-2xl;
  border: 1px solid $color-border-light;
  box-shadow: $shadow-sm;

  &:last-child {
    margin-bottom: 0;
  }

  @include mixins.mobile-only {
    padding: $spacing-lg $spacing-md;
    margin-bottom: $spacing-lg;
  }
}

// 区块头
.block-header {
  display: flex;
  align-items: flex-end;
  gap: $spacing-lg;
  margin-bottom: $spacing-sm;

  .block-no {
    font-family: $font-serif;
    font-size: 48px;
    font-weight: 900;
    line-height: 1;
    color: rgba(201, 169, 97, 0.25);
    letter-spacing: -2px;

    @include mixins.mobile-only { font-size: 36px; }
  }

  .block-title {
    font-size: $font-size-2xl;
    color: $color-primary;
    letter-spacing: 3px;
    line-height: 1.2;
  }

  .block-en {
    font-size: $font-size-xs;
    color: $color-gold;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-top: 4px;
  }
}

// 区块装饰分隔线
.ornament-line {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-bottom: $spacing-xl;

  .line-bar {
    flex: 1;
    height: 1px;
    background: linear-gradient(to right, transparent, rgba(201,169,97,0.5), transparent);
  }

  .line-leaf {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

// ========== 内容文章样式 ==========
.prose {
  font-size: $font-size-base;
  line-height: 2;
  color: $color-text-regular;
  text-align: justify;

  p { margin-bottom: $spacing-md; }

  .lead-paragraph {
    font-size: 17px;
    line-height: 2.2;

    .first-letter {
      font-family: $font-serif;
      font-size: 48px;
      font-weight: 700;
      color: $color-gold;
      float: left;
      line-height: 1;
      margin-right: $spacing-sm;
      margin-top: 6px;
    }
  }

  blockquote.quote-box {
    position: relative;
    margin: $spacing-xl $spacing-lg;
    padding: $spacing-lg $spacing-lg $spacing-lg 64px;
    background-color: rgba(201, 169, 97, 0.08);
    border-left: 3px solid $color-gold;
    border-radius: 0 $radius-sm $radius-sm 0;

    .quote-mark {
      position: absolute;
      top: $spacing-md;
      left: $spacing-md;
      opacity: 0.6;
    }

    p {
      font-family: $font-serif;
      font-size: $font-size-base;
      color: $color-primary-dark;
      line-height: 2;
      margin-bottom: $spacing-sm;
    }

    cite {
      display: block;
      font-size: $font-size-sm;
      color: $color-text-light;
      font-style: normal;
      text-align: right;
    }
  }

  .margin-top { margin-top: $spacing-lg; }
}

// ========== 立法背景三要点 ==========
.tri-points {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-md;
  margin: $spacing-xl 0;

  @include mixins.mobile-only {
    grid-template-columns: 1fr;
  }
}

.tri-card {
  background: linear-gradient(145deg, $color-bg 0%, $color-bg-white 100%);
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  padding: $spacing-lg;
  text-align: center;
  position: relative;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-3px);
    box-shadow: $shadow-md;
    border-color: rgba(201,169,97,0.4);
  }

  .tri-num {
    font-family: $font-serif;
    font-size: 28px;
    color: $color-gold;
    font-weight: 700;
    margin-bottom: $spacing-sm;
    line-height: 1;
  }

  .tri-title {
    font-size: $font-size-lg;
    color: $color-primary;
    letter-spacing: 2px;
    margin-bottom: $spacing-sm;
  }

  p {
    font-size: $font-size-sm;
    color: $color-text-regular;
    line-height: 1.8;
    text-align: justify;
  }
}

// ========== 体系结构篇章列表 ==========
.structure-tip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-sm $spacing-md;
  background-color: rgba(201, 169, 97, 0.08);
  border-radius: $radius-sm;
  border: 1px dashed rgba(201,169,97,0.35);
  margin-bottom: $spacing-xl;

  .tip-label {
    font-family: $font-serif;
    color: $color-primary;
    font-weight: 500;
    letter-spacing: 2px;
  }
  .tip-detail {
    font-size: $font-size-sm;
    color: $color-text-light;

    @include mixins.mobile-only { display: none; }
  }
}

.chapters-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.chapter-card {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: $spacing-lg;
  padding: $spacing-lg;
  background-color: $color-bg;
  border-radius: $radius-md;
  border: 1px solid $color-border-light;
  position: relative;
  transition: all $transition-base;

  &:hover {
    border-color: rgba(201,169,97,0.5);
    background-color: $color-bg-white;
    box-shadow: $shadow-sm;
  }

  @include mixins.mobile-only {
    grid-template-columns: 1fr;
    gap: $spacing-sm;
  }

  .chapter-left {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, $color-primary-dark, $color-primary);
    border-radius: $radius-sm;
    padding: $spacing-md;
    color: $color-text-on-dark;

    .chapter-no {
      font-family: $font-serif;
      font-size: $font-size-base;
      color: $color-gold;
      letter-spacing: 1px;
      margin-bottom: $spacing-xs;
      font-weight: 700;
    }
    .chapter-roman {
      font-size: 22px;
      font-weight: 700;
      color: $color-text-on-dark;
      letter-spacing: 1px;
    }
  }

  .chapter-body {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .chapter-head {
    display: flex;
    align-items: baseline;
    gap: $spacing-md;
    margin-bottom: $spacing-sm;
    flex-wrap: wrap;

    .chapter-title {
      font-size: $font-size-lg;
      color: $color-primary;
      letter-spacing: 2px;
    }

    .chapter-articles {
      font-size: $font-size-xs;
      color: $color-gold;
      padding: 2px 8px;
      border: 1px solid rgba(201,169,97,0.5);
      border-radius: 3px;
    }
  }

  .chapter-desc {
    font-size: $font-size-sm;
    color: $color-text-regular;
    line-height: 1.9;
    text-align: justify;
  }
}

// ========== 核心价值 ==========
.value-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-lg;

  @include mixins.mobile-only {
    grid-template-columns: 1fr;
  }
}

.value-card {
  background: linear-gradient(180deg, $color-bg-white 0%, $color-bg 100%);
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  padding: $spacing-xl $spacing-lg;
  position: relative;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-md;
    border-color: rgba(201,169,97,0.5);
  }

  .value-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: $spacing-md;

    .value-seal {
      opacity: 0.9;
    }

    .value-en {
      font-size: $font-size-xs;
      color: $color-text-light;
      letter-spacing: 1px;
      font-style: italic;
    }
  }

  .value-title {
    font-size: $font-size-lg;
    color: $color-primary;
    letter-spacing: 2px;
    margin-bottom: $spacing-sm;
    padding-bottom: $spacing-sm;
    border-bottom: 1px solid rgba(201,169,97,0.25);
  }

  .value-desc {
    font-size: $font-size-sm;
    color: $color-text-regular;
    line-height: 2;
    text-align: justify;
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
</style>
