<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import ChinaMap from '@/components/ChinaMap.vue'
import { assetUrl } from '@/utils/assets'

// ============================================================
// 地方生态法律治理实践成效 —— 12个典型案例
// 数据来源：地方实践.docx
// ============================================================

const cases = [
  {
    id: 1,
    region: '广东省广州市',
    title: '猎德涌黑臭水体治理获生态环境部全国推介',
    desc: '2026年6月25日，生态环境部例行新闻发布会将广州猎德涌作为全国黑臭水体治理标杆向全国推介。猎德涌采用"基于自然的解决方案"，合理调控水位，"让淤泥见阳光、中间走活水"，水质达Ⅲ类。坐落于天河CBD核心区，凭借高密度城区可复制、可推广的治水模式，成为国家级示范样板，此前已入选广州市美丽河湖优秀案例。',
    refs: [
      { label: '广州市人民政府 · 猎德涌"治水经"成全国标杆', url: 'https://www.gz.gov.cn/zt/lmgzsss/gzxd/content/post_10875206.html' }
    ],
    images: ['/images/practice/img_6.jpeg', '/images/practice/img_5.jpeg'],
    imgCaption: '图源百度'
  },
  {
    id: 2,
    region: '广东省深圳市',
    title: '全国首个生态环境公益基金',
    desc: '深圳在全国率先制定专门的生态环境公益诉讼法规《深圳经济特区生态环境公益诉讼规定》，设立全国首个生态环境公益基金，截至2025年3月底已接收资金1475.76万元。',
    refs: [
      { label: '深圳政法网 · 《这项创新机制，入选全省十大！》', url: 'http://www.szszfw.gov.cn/ggcx/content/post_1589377.html' },
      { label: '深圳政府在线 · 《以法治之笔绘就美丽生态画卷》', url: 'https://www.sz.gov.cn/cn/xxgk/zfxxgj/zwdt/content/post_12910513.html' }
    ],
    images: ['/images/practice/img_4.jpeg'],
    imgCaption: '鲲鹏径一号野生动物生态廊桥有效缝合梅林山、银湖山因城市建设造成的生态断点。图源上链接'
  },
  {
    id: 3,
    region: '广东省东莞市',
    title: '案例入选全国典型',
    desc: '东莞某电镀基地废水污染案入选生态环境部第四批生态环境损害赔偿十大典型案例，26家企业按份承担赔偿约5762万元，同步投入1.18亿元实施区域环境综合整治。',
    refs: [
      { label: '东莞市人民政府 · 《东莞生态环境损害赔偿案例入选全国典型》', url: 'https://www.dg.gov.cn/jjdz/bmdt/content/post_4482168.html' }
    ],
    images: ['/images/practice/img_3.png', '/images/practice/img_2.png', '/images/practice/img_1.png'],
    imgCaption: '图源上链接'
  },
  {
    id: 4,
    region: '浙江省湖州市安吉县',
    title: '"绿水青山就是金山银山"理念诞生地',
    desc: '安吉县是"绿水青山就是金山银山"理念发源地，20年来深耕"生态司法共同体"。建成生态共治中心，研发"生态共治大脑"；首创"替代性保护资金"机制；漂流项目保底分红从12万元跃升至200万元。',
    refs: [
      { label: '平安浙江网 · 《二十年法治护绿 谱写转化新答卷》', url: 'https://www.pazjw.gov.cn/duiwujianshe/202508/t20250815_31174757.shtml' }
    ],
    images: ['/images/practice/img_23.jpeg', '/images/practice/img_22.jpeg'],
    imgCaption: '图源百度'
  },
  {
    id: 5,
    region: '江苏省南通市',
    title: '全国首部生态环境损害赔偿地方性法规',
    desc: '南通出台全国首部专门规范生态环境损害赔偿工作的地方性法规《南通市生态环境损害赔偿程序规定》（2025年3月1日起施行），累计办案2300余件，数量居全国地级市之首。',
    refs: [
      { label: '江苏省人民政府 · 《南通已办理生态环境损害赔偿案2300余件》', url: 'https://www.jiangsu.gov.cn/art/2025/9/10/art_90953_11638120.html' }
    ],
    images: [],
    imgCaption: ''
  },
  {
    id: 6,
    region: '江苏省无锡市',
    title: '"法治+生态"双轮驱动，全国首家环责险直赔修复中心',
    desc: '无锡先后制定修订水环境保护、建筑垃圾管理、湿地保护等多部地方法规。成立全国首家环责险生态环境损害直赔修复中心，由保险公司直接支付修复费用。截至2025年8月，累计办理生态环境损害赔偿案件1670件，赔偿金额达4574.3万元。授牌成立4个市级生态环境损害赔偿示范修复基地。',
    refs: [
      { label: '江苏长安网 · 无锡"法治+生态"双轮驱动护航绿色发展', url: 'https://www.jszf.gov.cn/zyyg/jscawq/wuxi/202509/t20250929_3572205.shtml' },
      { label: '江苏省生态环境厅 · 全国首家！生态环境损害"零垫付"直赔！', url: 'https://sthjt.jiangsu.gov.cn/art/2025/3/18/art_84025_11519463.html' }
    ],
    images: ['/images/practice/img_21.png', '/images/practice/img_20.png'],
    imgCaption: '揭牌签约暨普法教育活动。图源上链接'
  },
  {
    id: 7,
    region: '广东省汕头市',
    title: '从"污染典型"到"治污典范"（全国法治政府建设示范项目）',
    desc: '2025年10月，汕头练江治理项目获评全国法治政府建设示范项目。同年6月，汕揭协同立法同步施行，开创粤东先河。练江水质从全流域黑臭改善至国考IV类，鱼类恢复至68种。',
    refs: [
      { label: '广东省生态环境厅 · 汕头以法治绘就练江碧水新貌', url: 'https://gdee.gd.gov.cn/dsdt3071/content/post_4801883.html' }
    ],
    images: ['/images/practice/img_19.png', '/images/practice/img_18.png', '/images/practice/img_17.jpeg', '/images/practice/img_16.jpeg'],
    imgCaption: '图1：海门湾，摄影：马卡；图2：龙舟赛现场，摄影：柯晓。图源广东省生态环境厅官网，描述：练江治理后的碧水实景。'
  },
  {
    id: 8,
    region: '广西壮族自治区北海市',
    title: '陆海统筹协同共治，入选中国改革2024年度典型案例',
    desc: '北海制定涠洲岛、沿海沙滩保护条例，划定海岸线300米控制线，推行"湾长制"划分6个海湾单元，以"湾长制"推进美丽海湾建设入选中国改革2024年度典型案例。',
    refs: [
      { label: '广西壮族自治环境厅 · 北海：构建陆海统筹协同共治体系', url: 'http://sthjt.gxzf.gov.cn/zwxx/sxdt/t25986373.shtml' }
    ],
    images: ['/images/practice/img_15.jpeg', '/images/practice/img_14.jpeg'],
    imgCaption: '涠洲岛。图源百度'
  },
  {
    id: 9,
    region: '内蒙古自治区包头市',
    title: '入选联合国"自然城市"',
    desc: '2024年10月，包头市入选联合国《生物多样性公约》第十六次缔约方大会（COP16）公布的"自然城市"。2008年《包头市南海子湿地自然保护区条例》实施以来，保护区面积由1558公顷增至1664公顷，湿地鸟类由77种增至242种。全市共有生态环保领域地方性法规14件。',
    refs: [
      { label: '中国人大网 · 包头：织密法治经纬，奏响草原欢歌', url: 'http://www.npc.gov.cn/npc/c2/c30834/202502/t20250225_443060.html' }
    ],
    images: ['/images/practice/img_13.jpeg', '/images/practice/img_12.jpeg'],
    imgCaption: '南海子湿地候鸟群。图源百度'
  },
  {
    id: 10,
    region: '广东省珠海市 + 中山市',
    title: '全省首个流域协同立法',
    desc: '珠海与中山共同探索前山河流域协同立法，2024年11月《珠海市前山河流域协同保护规定》经省人大常委会批准。这是广东省生态领域首部协同立法。前山河石角咀水闸国考断面2020—2023年连续4年水质优良，2021年入选"广东省十大美丽河湖"。',
    refs: [
      { label: '珠海市水务局 · 珠海携手中山建立健全前山河保护机制', url: 'https://sswj.zhuhai.gov.cn/zwgk/zhyw/content/post_3744527.html' }
    ],
    images: ['/images/practice/img_11.jpeg'],
    imgCaption: '前山河石角咀水闸。图源百度'
  },
  {
    id: 11,
    region: '安徽省安庆市',
    title: '全国首部保护江豚的地方性法规',
    desc: '安庆在全国率先出台《安庆市长江江豚保护条例》，这是全国首部针对单一濒危物种的地方性法规。长江安庆段江豚数量从2018年的130—150头增加至2024年底的190余头。此外，安庆还全省首推"无废城市"建设条例。',
    refs: [
      { label: '中国人大网 · 安庆人大：执"绿"为笔共绘绿色转型新画卷', url: 'http://www.npc.gov.cn/c2/c30834/202507/t20250702_446434.html' }
    ],
    images: ['/images/practice/img_10.jpeg', '/images/practice/img_9.png'],
    imgCaption: '安庆江豚。图源百度'
  },
  {
    id: 12,
    region: '青海省',
    title: '木里矿区非法采矿案（赔偿金额全国之最）',
    desc: '2025年12月26日，生态环境部等四部门发布第四批生态环境损害赔偿十大典型案例，青海木里矿区非法采矿案位列首位。该案造成11个矿坑、19座渣山，涉及赔偿金额约50.56亿元（全国最高），累计恢复湿地9784.2亩、种草复绿36042.53亩。',
    refs: [
      { label: '生态环境部 · 青海省木里矿区非法采矿生态环境损害赔偿系列案', url: 'https://www.mee.gov.cn/ywgz/fgbz/sthjshpczd/202512/t20251226_1139033.shtml' }
    ],
    images: ['/images/practice/img_8.jpeg', '/images/practice/img_7.jpeg'],
    imgCaption: '木里矿区。图1源上观新闻，图2源百度'
  }
]

// ==================== 地图省份映射 ====================
// 案例ID → 省份名（与 DataV GeoJSON 省份名一致）
const caseProvinceMap = {
  1: '广东省', 2: '广东省', 3: '广东省', 7: '广东省', 10: '广东省',
  4: '浙江省',
  5: '江苏省', 6: '江苏省',
  8: '广西壮族自治区',
  9: '内蒙古自治区',
  11: '安徽省',
  12: '青海省'
}

// 按省份分组案例
const casesByProvince = computed(() => {
  const map = {}
  cases.forEach(c => {
    const province = caseProvinceMap[c.id]
    if (province) {
      if (!map[province]) map[province] = []
      map[province].push(c)
    }
  })
  return map
})

// 有案例的省份名列表（传给地图组件灰显其余省份）
const caseProvinces = computed(() => Object.keys(casesByProvince.value))

// 当前选中省份（点击持久选中，不随鼠标移出清除）
const selectedProvince = ref(null)

// 当前省份的案例列表
const activeProvinceCases = computed(() => {
  if (!selectedProvince.value) return []
  return casesByProvince.value[selectedProvince.value] || []
})

// 当前省份第一个案例（地图展示区显示）
const firstCase = computed(() => activeProvinceCases.value[0] || null)

// 地图点击事件：持久选中省份
const onMapSelect = (province) => {
  selectedProvince.value = province
}

// ==================== 轮播状态 ====================
const currentIndex = ref(0)
const direction = ref('next') // 'next' | 'prev'
const isTransitioning = ref(false)
const activeImageIndex = ref(0)

const currentCase = computed(() => cases[currentIndex.value])
const totalCases = computed(() => cases.length)

const goTo = (index, dir = 'next') => {
  if (index === currentIndex.value || isTransitioning.value) return
  direction.value = dir
  isTransitioning.value = true
  activeImageIndex.value = 0
  setTimeout(() => {
    currentIndex.value = index
    isTransitioning.value = false
  }, 300)
}

const next = () => {
  const idx = (currentIndex.value + 1) % totalCases.value
  goTo(idx, 'next')
}

const prev = () => {
  const idx = (currentIndex.value - 1 + totalCases.value) % totalCases.value
  goTo(idx, 'prev')
}

const goToImage = (idx) => {
  activeImageIndex.value = idx
}

// 键盘导航
const handleKeydown = (e) => {
  if (e.key === 'ArrowLeft') prev()
  if (e.key === 'ArrowRight') next()
}

// 图片加载完成处理 - 淡入效果
const onImgLoad = (e) => {
  e.target.style.opacity = '1'
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="practice-page">
    <!-- 页头 -->
    <section class="hero">
      <div class="hero-inner container">
        <div class="hero-label">LOCAL PRACTICE</div>
        <h1 class="hero-title">地方生态法律治理实践成效</h1>
        <div class="hero-line"></div>
        <p class="hero-desc">
          汇集全国12个典型案例，展现各地以法治力量守护绿水青山的生动实践。
        </p>
      </div>
    </section>

    <!-- 地图交互区：悬停省份查看案例 -->
    <section class="map-section">
      <div class="map-section-inner container">
        <div class="map-section-header">
          <h2 class="map-section-title">中国地方实践地图</h2>
          <p class="map-section-desc">点击省份查看该地区生态法治实践案例（金色省份为有案例收录地区）</p>
        </div>

        <div class="map-layout">
          <!-- 左侧：中国地图 -->
          <div class="map-area">
            <ChinaMap
              :case-provinces="caseProvinces"
              @select="onMapSelect"
            />
          </div>

          <!-- 右侧：案例展示区（固定定位，不随滚动移动） -->
          <div class="case-display">
            <!-- 有案例时 -->
            <template v-if="firstCase">
              <div class="display-province">{{ selectedProvince }}</div>
              <div class="display-count">共 {{ activeProvinceCases.length }} 个案例</div>
              <transition name="case-fade" mode="out-in">
                <article :key="firstCase.id" class="display-case">
                  <div class="case-region">{{ firstCase.region }}</div>
                  <h3 class="case-title">{{ firstCase.title }}</h3>
                  <div class="case-desc">{{ firstCase.desc }}</div>
                  <div v-if="firstCase.images.length" class="case-images">
                    <img :src="assetUrl(firstCase.images[0])" :alt="firstCase.region" class="case-img lazy-img" loading="lazy" @load="onImgLoad" />
                    <img v-if="firstCase.images.length > 1" :src="assetUrl(firstCase.images[1])" :alt="firstCase.region" class="case-img lazy-img" loading="lazy" @load="onImgLoad" />
                  </div>
                  <div v-if="firstCase.refs.length" class="case-refs">
                    <a
                      v-for="(r, ri) in firstCase.refs"
                      :key="ri"
                      :href="r.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="case-ref"
                    >› {{ r.label }}</a>
                  </div>
                  <div v-if="activeProvinceCases.length > 1" class="case-more">
                    下方轮播查看全部 {{ activeProvinceCases.length }} 个案例
                  </div>
                </article>
              </transition>
            </template>

            <!-- 无案例时 -->
            <div v-else class="display-empty">
              <div v-if="selectedProvince" class="empty-text">
                <span class="empty-province">{{ selectedProvince }}</span>
                <p>该地区暂无案例收录</p>
              </div>
              <div v-else class="empty-default">
                <div class="empty-icon">
                  <svg viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="2"/><path d="M24 16 L 24 24 L 30 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                </div>
                <p>点击地图省份</p>
                <span>查看该地区地方实践案例</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 案例轮播主体 -->
    <main class="practice-main container">
      <!-- 案例计数 -->
      <div class="case-counter">
        <span class="counter-current">{{ String(currentIndex + 1).padStart(2, '0') }}</span>
        <span class="counter-divider">/</span>
        <span class="counter-total">{{ String(totalCases).padStart(2, '0') }}</span>
      </div>

      <!-- 轮播容器 -->
      <div class="carousel-wrapper">
        <transition :name="direction === 'next' ? 'slide-next' : 'slide-prev'" mode="out-in">
          <div :key="currentCase.id" class="case-card">
            <div class="case-layout">
              <!-- 左侧：图片区域 (70%) -->
              <div class="case-images">
                <div v-if="currentCase.images.length" class="image-stage">
                  <img
                    :src="assetUrl(currentCase.images[activeImageIndex])"
                    :alt="currentCase.region"
                    class="main-image lazy-img"
                    loading="lazy"
                    @load="onImgLoad"
                  />
                  <div v-if="currentCase.imgCaption" class="img-caption">{{ currentCase.imgCaption }}</div>
                </div>
                <div v-else class="image-placeholder">
                  <span class="placeholder-text">暂无图片</span>
                </div>

                <!-- 图片缩略图导航 -->
                <div v-if="currentCase.images.length > 1" class="image-thumbs">
                  <button
                    v-for="(img, idx) in currentCase.images"
                    :key="idx"
                    class="thumb-btn"
                    :class="{ active: idx === activeImageIndex }"
                    @click="goToImage(idx)"
                  >
                    <img :src="assetUrl(img)" :alt="`缩略图${idx+1}`" loading="lazy" @load="onImgLoad" />
                  </button>
                </div>
              </div>

              <!-- 右侧：文字区域 (30%) -->
              <div class="case-text">
                <div class="text-region">{{ currentCase.region }}</div>
                <h2 class="text-title">{{ currentCase.title }}</h2>
                <div class="text-divider"></div>
                <p class="text-desc">{{ currentCase.desc }}</p>

                <div v-if="currentCase.refs.length" class="text-refs">
                  <div class="refs-label">参考来源</div>
                  <a
                    v-for="(r, ri) in currentCase.refs"
                    :key="ri"
                    :href="r.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ref-link"
                  >
                    <span class="ref-icon">›</span>
                    {{ r.label }}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </transition>
      </div>

      <!-- 控制栏 -->
      <div class="carousel-controls">
        <button class="ctrl-btn ctrl-prev" @click="prev()" aria-label="上一个案例">
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>

        <!-- 导航指示器 -->
        <div class="indicators">
          <button
            v-for="(c, idx) in cases"
            :key="c.id"
            class="indicator"
            :class="{ active: idx === currentIndex }"
            @click="goTo(idx, idx > currentIndex ? 'next' : 'prev')"
            :aria-label="`案例 ${idx + 1}`"
          >
            <span class="ind-number">{{ idx + 1 }}</span>
          </button>
        </div>

        <button class="ctrl-btn ctrl-next" @click="next()" aria-label="下一个案例">
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </main>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.practice-page {
  background-color: $color-bg;
  min-height: 100vh;
  padding-top: $navbar-height;
  color: $color-text-regular;
  font-family: $font-sans;
}

// ==================== 地图交互区 ====================
.map-section {
  padding: $spacing-xl 0;
  background: linear-gradient(180deg, $color-bg 0%, $color-bg-alt 100%);
}
.map-section-inner { width: 100%; }
.map-section-header {
  text-align: center;
  margin-bottom: $spacing-xl;
}
.map-section-title {
  font-family: $font-serif;
  font-size: clamp(22px, 3vw, 32px);
  color: $color-primary-dark;
  letter-spacing: 4px;
  margin: 0 0 $spacing-sm;
  font-weight: 700;
}
.map-section-desc {
  font-size: $font-size-sm;
  color: $color-text-light;
  letter-spacing: 1px;
}

// 地图+案例布局
.map-layout {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
  @include mixins.md-up {
    flex-direction: row;
    align-items: flex-start; // sticky 定位需要 flex-start
  }
}

// 左侧地图
.map-area {
  flex: 0 0 100%;
  height: 400px;
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  overflow: hidden;
  position: relative;
  @include mixins.md-up {
    flex: 0 0 58%;
    max-width: 58%;
    height: 680px;
  }
}

// 右侧案例展示（固定定位，不随页面滚动移动）
.case-display {
  flex: 0 0 100%;
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  box-shadow: $shadow-sm;
  display: flex;
  flex-direction: column;
  min-height: 400px;
  @include mixins.md-up {
    flex: 0 0 42%;
    max-width: 42%;
    min-height: 520px;
    // 固定定位：滚动时保持在视口顶部
    position: sticky;
    top: calc(#{$navbar-height} + #{$spacing-md});
    max-height: calc(100vh - #{$navbar-height} - #{$spacing-xl});
    overflow-y: auto;
  }
}

.display-province {
  font-family: $font-serif;
  font-size: $font-size-xl;
  color: $color-primary-dark;
  font-weight: 700;
  letter-spacing: 3px;
  margin-bottom: $spacing-xs;
}
.display-count {
  font-size: $font-size-xs;
  color: $color-gold-dark;
  letter-spacing: 1px;
  margin-bottom: $spacing-md;
  padding-bottom: $spacing-sm;
  border-bottom: 1px dashed $color-border;
}

.display-case {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.case-region {
  font-size: $font-size-sm;
  color: $color-gold-dark;
  letter-spacing: 1px;
  font-weight: 600;
  margin-bottom: $spacing-xs;
}
.case-title {
  font-family: $font-serif;
  font-size: $font-size-lg;
  color: $color-primary-dark;
  line-height: 1.5;
  margin: 0 0 $spacing-sm;
  font-weight: 700;
}
.case-desc {
  font-size: $font-size-sm;
  line-height: 1.9;
  color: $color-text-regular;
  margin-bottom: $spacing-md;
  letter-spacing: 0.3px;
}
.case-images {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-md;
  .case-img {
    flex: 1;
    max-height: 160px;
    object-fit: cover;
    border-radius: $radius-sm;
    border: 1px solid $color-border-light;
  }
}
.case-refs {
  margin-top: auto;
  padding-top: $spacing-sm;
  border-top: 1px dashed $color-border;
  .case-ref {
    display: block;
    font-size: $font-size-xs;
    color: $color-primary-light;
    text-decoration: none;
    line-height: 1.7;
    margin-bottom: 2px;
    &:hover { color: $color-primary-dark; text-decoration: underline; }
  }
}
.case-more {
  margin-top: $spacing-sm;
  padding: $spacing-xs $spacing-sm;
  background: rgba(201,169,97,0.08);
  border-radius: $radius-sm;
  font-size: $font-size-xs;
  color: $color-gold-dark;
  text-align: center;
  letter-spacing: 1px;
}

// 无案例状态
.display-empty {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  .empty-text {
    text-align: center;
    .empty-province {
      display: block;
      font-family: $font-serif;
      font-size: $font-size-xl;
      color: $color-text-light;
      margin-bottom: $spacing-sm;
    }
    p { font-size: $font-size-sm; color: $color-text-light; }
  }
  .empty-default {
    text-align: center;
    color: $color-text-light;
    .empty-icon {
      color: $color-border;
      margin-bottom: $spacing-md;
      display: flex;
      justify-content: center;
    }
    p { font-size: $font-size-base; margin-bottom: $spacing-xs; }
    span { font-size: $font-size-xs; }
  }
}

// 案例切换过渡
.case-fade-enter-active, .case-fade-leave-active {
  transition: opacity 0.25s ease;
}
.case-fade-enter-from, .case-fade-leave-to {
  opacity: 0;
}

// ==================== Hero ====================
.hero {
  position: relative;
  padding: $spacing-2xl 0 $spacing-xl;
  background:
    radial-gradient(circle at 15% 20%, rgba(90,155,110,0.12), transparent 45%),
    radial-gradient(circle at 85% 80%, rgba(201,169,97,0.10), transparent 50%),
    linear-gradient(180deg, #fff9ee 0%, $color-bg 100%);
  border-bottom: 1px solid $color-border;
  overflow: hidden;
}
.hero-inner { position: relative; text-align: center; }
.hero-label {
  font-size: $font-size-xs; letter-spacing: 6px; color: $color-gold-dark;
  margin-bottom: $spacing-md; font-weight: 600;
}
.hero-title {
  font-family: $font-serif;
  font-size: clamp(28px, 4vw, 48px);
  color: $color-primary-dark;
  letter-spacing: 3px;
  margin: 0 0 $spacing-sm;
  font-weight: 700;
}
.hero-line {
  width: 80px; height: 2px; margin: 0 auto $spacing-lg;
  background: linear-gradient(90deg, transparent, $color-gold, transparent);
}
.hero-desc {
  max-width: 680px; margin: 0 auto;
  font-size: $font-size-base;
  color: $color-text-regular;
  line-height: 2;
}

// ==================== 主体 ====================
.practice-main {
  padding: $spacing-xl $spacing-lg $spacing-2xl;
  max-width: 1400px;
}

// 计数器
.case-counter {
  text-align: center;
  margin-bottom: $spacing-lg;
  font-family: $font-serif;
  .counter-current {
    font-size: $font-size-2xl; font-weight: 700; color: $color-primary-dark;
  }
  .counter-divider { color: $color-text-light; margin: 0 4px; }
  .counter-total { color: $color-text-light; font-size: $font-size-lg; }
}

// 轮播容器
.carousel-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: $radius-lg;
}

// 案例卡片
.case-card {
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(26, 60, 46, 0.08);
}

// 左右布局
.case-layout {
  display: flex;
  flex-direction: column;
  @include mixins.md-up {
    flex-direction: row;
  }
}

// ==================== 左侧图片区 (70%) ====================
.case-images {
  flex: 0 0 100%;
  @include mixins.md-up {
    flex: 0 0 70%;
    max-width: 70%;
  }
  background: #f5f5f0;
  display: flex;
  flex-direction: column;
}
.image-stage {
  position: relative;
  flex: 1;
  min-height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  overflow: hidden;
  @include mixins.md-up {
    min-height: 480px;
  }
}
.main-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  opacity: 0;
  transition: opacity 0.4s ease;
}
.lazy-img {
  opacity: 0;
  transition: opacity 0.4s ease;
}
.lazy-img[loading="lazy"] {
  min-height: 200px;
  background-color: #f5f5f0;
}
img.lazy-img:not([src]) {
  opacity: 1;
}
.img-caption {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding: $spacing-xs $spacing-md;
  font-size: $font-size-xs;
  color: $color-text-light;
  background: linear-gradient(180deg, transparent, rgba(0,0,0,0.5));
  text-align: center;
  line-height: 1.6;
}

// 缩略图
.image-thumbs {
  display: flex;
  gap: $spacing-xs;
  padding: $spacing-sm;
  background: #f0f0eb;
  justify-content: center;
  overflow-x: auto;
}
.thumb-btn {
  flex-shrink: 0;
  width: 64px; height: 48px;
  border: 2px solid transparent;
  border-radius: $radius-sm;
  overflow: hidden;
  cursor: pointer;
  padding: 0;
  background: #fff;
  transition: border-color $transition-base;
  &:hover { border-color: $color-gold; }
  &.active { border-color: $color-primary; }
  img {
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
  }
}

// 无图片占位
.image-placeholder {
  flex: 1;
  min-height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f0eb;
  @include mixins.md-up { min-height: 480px; }
  .placeholder-text {
    font-size: $font-size-lg;
    color: $color-text-light;
  }
}

// ==================== 右侧文字区 (30%) ====================
.case-text {
  flex: 0 0 100%;
  padding: $spacing-lg;
  @include mixins.md-up {
    flex: 0 0 30%;
    max-width: 30%;
    padding: $spacing-xl $spacing-lg;
    overflow-y: auto;
    max-height: 600px;
  }
  display: flex;
  flex-direction: column;
}
.text-region {
  font-size: $font-size-sm;
  color: $color-gold-dark;
  letter-spacing: 2px;
  font-weight: 600;
  margin-bottom: $spacing-xs;
}
.text-title {
  font-family: $font-serif;
  font-size: clamp(18px, 2vw, 22px);
  color: $color-primary-dark;
  line-height: 1.5;
  margin: 0 0 $spacing-sm;
  font-weight: 700;
}
.text-divider {
  width: 40px; height: 2px;
  background: $color-gold;
  margin-bottom: $spacing-md;
}
.text-desc {
  font-size: $font-size-sm;
  line-height: 2;
  color: $color-text-regular;
  letter-spacing: 0.3px;
  margin: 0 0 $spacing-lg;
  flex: 1;
}

// 参考来源
.text-refs {
  padding-top: $spacing-md;
  border-top: 1px dashed $color-border-light;
}
.refs-label {
  font-size: $font-size-xs;
  color: $color-text-light;
  margin-bottom: $spacing-xs;
  letter-spacing: 1px;
}
.ref-link {
  display: flex;
  align-items: flex-start;
  gap: $spacing-xs;
  font-size: $font-size-xs;
  color: $color-primary-light;
  text-decoration: none;
  line-height: 1.7;
  margin-bottom: $spacing-xs;
  transition: color $transition-base;
  &:hover { color: $color-primary-dark; text-decoration: underline; }
  .ref-icon { color: $color-gold; flex-shrink: 0; }
}

// ==================== 控制栏 ====================
.carousel-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-lg;
  margin-top: $spacing-xl;
}
.ctrl-btn {
  width: 44px; height: 44px;
  border-radius: 50%;
  border: 2px solid $color-border;
  background: $color-bg-white;
  color: $color-primary;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all $transition-base;
  flex-shrink: 0;
  &:hover {
    background: $color-primary;
    color: #fff;
    border-color: $color-primary;
    transform: scale(1.05);
  }
  &:active { transform: scale(0.95); }
}

// 导航指示器
.indicators {
  display: flex;
  gap: $spacing-xs;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 700px;
}
.indicator {
  width: 32px; height: 32px;
  border-radius: 50%;
  border: 1px solid $color-border;
  background: $color-bg-white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all $transition-base;
  padding: 0;
  .ind-number {
    font-size: $font-size-xs;
    color: $color-text-light;
    font-weight: 600;
  }
  &:hover {
    border-color: $color-primary-light;
    .ind-number { color: $color-primary-light; }
  }
  &.active {
    background: $color-primary;
    border-color: $color-primary;
    .ind-number { color: #fff; }
    transform: scale(1.1);
  }
}

// ==================== 过渡动画 ====================
.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition: all 0.3s ease;
}
.slide-next-enter-from {
  opacity: 0;
  transform: translateX(40px);
}
.slide-next-leave-to {
  opacity: 0;
  transform: translateX(-40px);
}
.slide-prev-enter-from {
  opacity: 0;
  transform: translateX(-40px);
}
.slide-prev-leave-to {
  opacity: 0;
  transform: translateX(40px);
}
</style>
