<script setup>
// ============================================================
// History.vue —— 发展历程
// 内容来自「发展历程.docx」，包含 4 个阶段共 35 张配图
// ============================================================
import { assetUrl } from '@/utils/assets'

// 图片加载完成处理 - 淡入效果
const onImgLoad = (e) => {
  e.target.style.opacity = '1'
}

const stages = [
  {
    id: 'stage-1',
    index: '一',
    title: '环境法治起步阶段',
    period: '1972 — 1989',
    color: '#c9a961',
    events: [
      {
        year: '1972',
        title: '中国派团参加联合国人类环境会议',
        desc: '中国派团参加联合国人类环境会议，开始意识到环境问题对经济社会发展的影响。',
        legal: '此次会议是推动中国环保事业起步的外部契机。',
        images: ['/images/history/img_6.jpeg', '/images/history/img_5.png'],
        caption: '图：1972 联合国人类环境会议',
        refs: [
          { label: '人民网 · 周恩来为新中国环保事业奠基', url: 'http://zhouenlai.people.com.cn/n1/2018/0716/c409117-30150499-5.html' }
        ]
      },
      {
        year: '1973',
        title: '首次全国环境保护会议召开，制定首部环保综合性法规',
        desc: '1973年8月，在周恩来指导下，国务院召开首次全国环境保护会议，提出"全面规划、合理布局、综合利用、化害为利、依靠群众、大家动手、保护环境、造福人民"的32字方针，并制定首部环保综合性法规《关于保护和改善环境的若干规定（试行草案）》，同年11月13日由国务院发布。',
        legal: '这是中国环境法治的破冰之举，首次将环境保护纳入政府职能范围。该文件虽非法律，但奠定了后续立法的基本原则，明确中国不走西方"先污染后治理"的老路。',
        images: ['/images/history/img_4.png'],
        refs: [
          { label: '北京组工 · 我国制定第一部环境保护综合性法规', url: 'https://zt.bjdj.gov.cn/rdztarticle/31889.html' },
          { label: '生态环境部 · 首次全国环境保护会议召开', url: 'https://www.mee.gov.cn/home/ztbd/2020/wdlchhcj_1/yldf/202001/t20200109_758343.shtml' }
        ]
      },
      {
        year: '1978',
        title: '环境保护写入宪法',
        desc: '1978年《宪法》第11条第3款规定"国家保护环境和自然资源，防治污染和其他公害"。',
        legal: '为后续环境立法提供了宪法依据。',
        images: ['/images/history/img_3.png'],
        refs: [
          { label: '生态环境部 · 环境保护写入宪法', url: 'https://www.mee.gov.cn/home/ztbd/2020/wdlchhcj_1/yldf/202001/t20200109_758340.shtml' }
        ]
      },
      {
        year: '1979',
        title: '第一部环境法律颁布',
        desc: '1979年9月，第一部单行环境保护法律出台。',
        legal: '这是我国第一部单行的环境保护法律，标志着中国环保事业正式进入法制轨道。该法建立了环保机构、环评等重大制度。',
        images: ['/images/history/img_2.png']
      },
      {
        year: '1982',
        title: '宪法进一步强化生态环境条款',
        desc: '1982年宪法进一步规定"国家保护和改善生活环境和生态环境，防治污染和其他公害"。',
        legal: '在1978年基础上进一步强化，将"生态环境"保护写入根本大法。'
      },
      {
        year: '1983',
        title: '《海洋环境保护法》实施',
        desc: '实施《中华人民共和国海洋环境保护法》。',
        legal: '是我国首部针对海洋环境的专项立法，为海域污染防治和海洋资源保护提供了专门法律依据。',
        images: ['/images/history/img_1.png'],
        refs: [
          { label: '生态环境部 · 实施《中华人民共和国海洋环境保护法》', url: 'https://www.mee.gov.cn/home/ztbd/2020/wdlchhcj_1/ggkf/202001/t20200109_758376.shtml' }
        ]
      },
      {
        year: '1983.12',
        title: '环境保护被确立为基本国策',
        desc: '第二次全国环境保护会议召开，正式将环境保护确立为基本国策。',
        legal: '"基本国策"的定位极大提升了环保工作的政治地位，为此后立法和执法提供了顶层政策依据。',
        images: ['/images/history/img_35.jpeg', '/images/history/img_34.png'],
        refs: [
          { label: '生态环境部 · 第二次全国环境保护会议', url: 'https://www.mee.gov.cn/zjhb/lsj/lsj_zyhy/201807/t20180713_446638.shtml' },
          { label: '生态环境部 · 保护环境确定为基本国策', url: 'https://www.mee.gov.cn/home/ztbd/2020/wdlchhcj_1/ggkf/202001/t20260109_758374.shtml' }
        ]
      },
      {
        year: '1984.05',
        title: '《水污染防治法》颁布',
        desc: '1984年5月颁布《中华人民共和国水污染防治法》。',
        legal: '首次系统规范了水污染预防与治理，确立了排污许可、水质标准等核心制度，填补了水环境领域的立法空白。',
        images: ['/images/history/img_33.png'],
        refs: [
          { label: '水污染防治法 全文', url: 'http://www.jxzycourt.gov.cn/lawdb/show.php?fid=3542' },
          { label: '生态环境部 · 《中华人民共和国水污染防治法》颁布', url: 'https://www.mee.gov.cn/home/ztbd/2020/wdlchhcj_1/ggkf/202001/t20200109_758372.shtml' }
        ]
      },
      {
        year: '1986',
        title: '开展环境监理试点',
        desc: '1986年开展环境监理试点。',
        legal: '标志着环境执法监督体系开始从行政管理向专业化、现场化监管迈进，为后续强化执法提供了实践基础。',
        images: ['/images/history/img_32.png'],
        refs: [
          { label: '生态环境部 · 开展环境监理试点', url: 'https://www.mee.gov.cn/home/ztbd/2020/wdlchhcj_1/ggkf/202001/t20200109_758366.shtml' }
        ]
      },
      {
        year: '1989.12.26',
        title: '《环境保护法》通过并施行',
        desc: '七届全国人大常委会第十一次会议通过《中华人民共和国环境保护法》，同日公布施行，取代1979年试行法。',
        legal: '是环境领域的基本法，标志着我国环境法制进入新阶段。',
        images: ['/images/history/img_31.jpeg']
      }
    ]
  },
  {
    id: 'stage-2',
    index: '二',
    title: '可持续发展阶段',
    period: '1992 — 2011',
    color: '#5a9b6e',
    events: [
      {
        year: '1992.06',
        title: '签署《里约宣言》，承诺可持续发展',
        desc: '李鹏总理率团出席联合国环境与发展大会，在《里约宣言》上签字，承诺履行会议各项决议文件。',
        legal: '国际承诺倒逼国内立法提速，"可持续发展"开始影响中国环境立法理念。',
        images: ['/images/history/img_30.jpeg'],
        refs: [
          { label: '外交部 · 1992年联合国环境与发展大会', url: 'https://www.fmprc.gov.cn/ziliao_674904/historytoday_674971/200306/t20030603_7949077.shtml' }
        ]
      },
      {
        year: '1992.08',
        title: '《中国环境与发展的十大对策》发布',
        desc: '国务院批准发布《中国环境与发展的十大对策》。',
        legal: '文件明确提出转变发展战略、走可持续发展道路，是国际承诺向国内政策转化的首个纲领性文件。'
      },
      {
        year: '1994.03.25',
        title: '《中国21世纪议程》通过',
        desc: '国务院第16次常务会议通过《中国21世纪议程——中国21世纪人口、环境与发展白皮书》，国发〔1994〕37号。',
        legal: '标志着中国环保开始走向可持续发展阶段。',
        images: ['/images/history/img_29.jpeg'],
        refs: [
          { label: '中央人民政府 · 中国的环境保护', url: 'https://www.gov.cn/zhengce/2005-05/25/content_2615739.htm' }
        ]
      },
      {
        year: '1995',
        title: '可持续发展上升为国家战略',
        desc: '党的十四届五中全会提出实施"可持续发展战略"。',
        legal: '可持续发展从政策文件上升为国家战略，为此后环境立法全面贯彻可持续发展理念提供了顶层法治指引。',
        images: ['/images/history/img_28.png'],
        refs: [
          { label: '陕西党建网 · 可持续发展战略', url: 'https://www.sx-dj.gov.cn/ztzl/zl70nfjxsd/1619963668286406658.html' }
        ]
      },
      {
        year: '1998',
        title: '建立环境影响评价制度',
        desc: '1998 年建立环境影响评价制度。',
        legal: '环评制度以法律形式固定了"预防为主"原则，成为建设项目准入的法定门槛，是环境风险源头防控的重要制度创新。',
        images: ['/images/history/img_27.png'],
        refs: [
          { label: '生态部 · 建立环境影响评价制度', url: 'https://www.mee.gov.cn/home/ztbd/2020/wdlchhcj_1/ggkf/202001/t20200109_758358.shtml' }
        ]
      },
      {
        year: '2005',
        title: '《国家突发环境事件应急预案》颁布',
        desc: '2005《国家突发环境事件应急预案》颁布。',
        legal: '该预案将应急响应纳入规范化程序，增强了环境风险应对的法治化、系统化水平，完善了环境应急法律体系。',
        images: ['/images/history/img_26.png'],
        refs: [
          { label: '生态环境部 · 《国家突发环境事件应急预案》颁布', url: 'https://www.mee.gov.cn/home/ztbd/2020/wdlchhcj_1/ggkf/202001/t20200109_758352.shtml' }
        ]
      },
      {
        year: '2007',
        title: '《中国应对气候变化国家方案》颁布',
        desc: '2007《中国应对气候变化国家方案》颁布。',
        legal: '作为首部应对气候变化的综合性政策文件，其颁布推动了国内气候治理的法治化进程，为后续低碳立法奠定了政策基础。',
        images: ['/images/history/img_25.png'],
        refs: [
          { label: '生态环境部 · 《中国应对气候变化国家方案》颁布', url: 'https://www.mee.gov.cn/home/ztbd/2020/wdlchhcj_1/ggkf/202001/t20200109_758346.shtml' }
        ]
      }
    ]
  },
  {
    id: 'stage-3',
    index: '三',
    title: '生态文明深化阶段',
    period: '2012 — 2023',
    color: '#2d5a3d',
    events: [
      {
        year: '2012',
        title: '生态文明纳入"五位一体"总体布局',
        desc: '党的十八大将生态文明建设纳入"五位一体"总体布局。',
        legal: '生态文明从单领域工作上升为国家总体布局的重要组成部分，开启了环境法治"立法力度最大、监管执法最严"的时期。'
      },
      {
        year: '2014.04.24',
        title: '"史上最严环保法"修订通过',
        desc: '十二届全国人大常委会第八次会议高票通过修订后的《环境保护法》，2015年1月1日起施行。',
        legal: '此次修订将"推进生态文明建设"列入立法目的，首次将"保护优先"列为第一基本原则。条文从47条增至70条，被称"史上最严环保法"。',
        refs: [
          { label: '中国政府网 · 《中华人民共和国主席令（第九号）》', url: 'https://www.gov.cn/xinwen/2014-04/24/content_2666283.htm' }
        ]
      },
      {
        year: '2015',
        title: '中央环保督察制度建立',
        desc: '2015年中央环保督察制度建立。',
        legal: '环保督察成为"党政同责、一岗双责"的制度化抓手，极大推动了地方环保法治的落地执行。',
        images: ['/images/history/img_24.png'],
        refs: [
          { label: '生态环境部 · 中央生态环境保护督察制度建立并有效运行', url: 'https://www.mee.gov.cn/home/ztbd/2020/wdlchhcj_1/zxfx/202001/t20200109_758364.shtml' }
        ]
      },
      {
        year: '2017',
        title: '划定并严守生态保护红线',
        desc: '2017划定并严守生态红保护线。',
        legal: '生态保护红线制度通过中央文件确立并逐步纳入法律法规，成为国土空间管控和生态安全法治保障的关键措施。',
        images: ['/images/history/img_23.png', '/images/history/img_22.jpeg', '/images/history/img_21.jpeg', '/images/history/img_20.jpeg'],
        refs: [
          { label: '中央人民政府 · 中共中央办公厅 国务院办公厅印发《关于划定并严守生态保护红线的若干意见》', url: 'https://www.gov.cn/xinwen/2017-02/07/content_5166291.htm' }
        ]
      },
      {
        year: '2018',
        title: '生态环境部组建',
        desc: '2018年生态环境部组建。',
        legal: '机构改革将分散的环保职能统一整合，为后续法典编纂奠定了组织基础。',
        images: ['/images/history/img_19.jpeg', '/images/history/img_18.jpeg'],
        refs: [
          { label: '中国环境新闻网 · 生态环境部正式揭牌', url: 'https://www.cfej.net/bwzl/bwyw/201807/t20180730_573569.shtml' },
          { label: '中国环境 · 从环境保护部到生态环境部', url: 'https://www.cenews.com.cn/news.html?aid=31895' }
        ]
      },
      {
        year: '2018—2022',
        title: '环境法律体系日臻完善',
        desc: '土壤污染防治法等近10部单行法制定出台；大气污染防治法等10多部完成修订。长江保护法、湿地保护法、黄河保护法、青藏高原生态保护法等相继出台。',
        legal: '环境法律体系涵盖法律30多部、行政法规100多件、地方性法规1000余件，为法典化积累了充分的制度素材。'
      },
      {
        year: '2023.06.28',
        title: '设立全国生态日（8月15日）',
        desc: '十四届全国人大常委会第三次会议通过决定，将8月15日设立为全国生态日。',
        legal: '全国生态日以国家立法形式确立，标志着生态文明意识提升到国家纪念日的高度。',
        images: ['/images/history/img_17.jpeg', '/images/history/img_16.jpeg', '/images/history/img_15.png'],
        refs: [
          { label: '国家林业和草原局 · 全国生态日诞生记', url: 'https://www.forestry.gov.cn/c/www/dzbhdt/684385.jhtml' }
        ]
      }
    ]
  },
  {
    id: 'stage-4',
    index: '四',
    title: '生态环境法典时代',
    period: '2023 — 2026',
    color: '#1a3c2e',
    events: [
      {
        year: '2023.11.03',
        title: '生态环境法典编纂工作正式启动',
        desc: '2023年11月3日，生态环境法典编纂工作正式启动。',
        legal: '分散立法带来立法冲突与重复、碎片化与系统性不足等问题，法典化成为破解这些难题的必然选择。',
        refs: [
          { label: '生态环境部 · 沈春耀：编纂生态环境法典', url: 'https://www.mee.gov.cn/home/ztbd/2022/sthjpf/fgbzjd/flxzfgjd/202604/t20260423_1149948.shtml' }
        ]
      },
      {
        year: '2024.07',
        title: '法典编纂列为全面深化改革重大政治任务',
        desc: '党的二十届三中全会将"编纂生态环境法典"列为全面深化改革的重大政治任务。',
        legal: '法典编纂从部门工作上升为党中央重大决策部署。',
        images: ['/images/history/img_14.jpeg', '/images/history/img_13.jpeg'],
        refs: [
          { label: '西藏自治区生态环境厅 · 以生态环境法典开启环境法治新篇章', url: 'https://ee.xizang.gov.cn/xwzx/ztzl/xjpxsdzgtsshzysxztjy/202506/t20250605_482337.html' }
        ]
      },
      {
        year: '2025.03',
        title: '习近平总书记主持原则同意法典草案请示',
        desc: '习近平总书记主持召开中央政治局常委会会议，听取审议并原则同意法典草案的请示。',
        legal: '体现了党中央对法典编纂工作的最高政治决策与直接领导。',
        images: ['/images/history/img_12.jpeg'],
        refs: [
          { label: '最高法 · 关于《中华人民共和国生态环境法典（草案）》的说明（摘要）', url: 'https://www.court.gov.cn/zixun/xiangqing/491691.html' }
        ]
      },
      {
        year: '2025.04',
        title: '法典草案整体亮相，初次审议',
        desc: '法典草案整体亮相初次审议（总则、污染防治、生态保护、绿色低碳发展、法律责任和附则5编）。',
        legal: '草案首次向社会公开，标志着法典从幕后走向台前。',
        images: ['/images/history/img_11.jpeg'],
        refs: [
          { label: '中国人大网 · 生态环境法典草案完整亮相', url: 'http://www.npc.gov.cn/npc/c1773/c1848/c21114/sthjfdlf/sthjfdlf010/202512/t20251225_450573.html' }
        ]
      },
      {
        year: '2025.12',
        title: '法典草案三次审议',
        desc: '生态环境法典草案三次审议稿提请十四届全国人大常委会第十九次会议审议。',
        legal: '法典草案经"分拆审议"后重新"合体"完成三审，标志着法典编纂工作已基本成熟，为提交全国人民代表大会表决奠定了坚实基础。',
        images: ['/images/history/img_10.jpeg'],
        refs: [
          { label: '中国人大网 · 生态环境法典草案三审稿亮相 回应社会关切', url: 'http://www.npc.gov.cn/npc/c2/c30834/202602/t20260211_451551.html' }
        ]
      },
      {
        year: '2026.03.12',
        title: '《生态环境法典》高票表决通过',
        desc: '十四届全国人大四次会议高票表决通过《中华人民共和国生态环境法典》，共5编、1242条、16万余字。国家主席习近平签署第七十号主席令予以公布。',
        legal: '这是继民法典之后我国第二部以"法典"命名的法律，也是世界上第一部以"生态环境"命名的法典。法典综合运用"编订纂修"等立法技术，打通此前法出多门带来的衔接不畅问题。',
        images: ['/images/history/img_9.png', '/images/history/img_8.png', '/images/history/img_7.jpeg'],
        refs: [
          { label: '全国人大会议表决通过《生态环境法典》', url: 'http://www.npc.gov.cn/c2/c30834/202603/t20260312_453172.html' },
          { label: '中国人大网 · 关于《生态环境法典（草案）》的说明（摘要）', url: 'http://www.npc.gov.cn/npc/c2/kgfb/202603/t20260306_452194.html' },
          { label: '最高法 · 以法为纲 山青水长——《生态环境法典》诞生记', url: 'https://www.spp.gov.cn/tt/202603/t20260313_723935.shtml' }
        ]
      },
      {
        year: '2026.08.15',
        title: '法典正式施行，进入法典化时代',
        desc: '2026年8月15日（全国生态日）法典正式施行，《环境保护法》等10部法律同时废止。',
        legal: '我国生态环境保护正式进入"法典化"时代，单行法时代落幕，统一适用新法典。'
      }
    ]
  }
]

// 将事件按奇偶索引分为左右两列，实现交替展示且纵向独立流动
const splitEvents = (events) => ({
  left: events.filter((_, i) => i % 2 === 0),
  right: events.filter((_, i) => i % 2 === 1)
})
</script>

<template>
  <div class="history-page">
    <!-- 页头 -->
    <section class="hero">
      <div class="hero-inner container">
        <div class="hero-label">DEVELOPMENT HISTORY</div>
        <h1 class="hero-title">中国环境法治发展历程</h1>
        <p class="hero-sub">一九七二 · 至 · 二〇二六</p>
        <div class="hero-line"></div>
        <p class="hero-desc">
          从1972年联合国人类环境会议启程，到2026年《生态环境法典》正式施行——
          跨越半个世纪，见证中国环保法治从起步、发展、深化到迈入法典时代的伟大历程。
        </p>
      </div>
    </section>

    <!-- 阶段快速导航 -->
    <section class="stage-nav container">
      <a v-for="s in stages" :key="s.id" :href="`#${s.id}`" class="stage-chip" :style="{ borderColor: s.color, color: s.color }">
        <span class="chip-index">{{ s.index }}</span>
        <span class="chip-title">{{ s.title }}</span>
        <span class="chip-period">{{ s.period }}</span>
      </a>
    </section>

    <!-- 内容主体：四个阶段 -->
    <main class="history-main container">
      <section v-for="stage in stages" :key="stage.id" :id="stage.id" class="stage-section">
        <header class="stage-header" :style="{ borderColor: stage.color }">
          <div class="stage-index" :style="{ background: stage.color }">{{ stage.index }}</div>
          <div class="stage-head">
            <h2 class="stage-title">{{ stage.title }}</h2>
            <div class="stage-period" :style="{ color: stage.color }">{{ stage.period }}</div>
          </div>
        </header>

        <!-- 时间轴 -->
        <div class="timeline">
          <div class="timeline-line" :style="{ background: stage.color }"></div>
          <div class="timeline-cols">
            <!-- 左列 -->
            <div class="timeline-col timeline-col--left">
              <article v-for="(ev, i) in splitEvents(stage.events).left" :key="i * 2" class="timeline-item">
                <div class="tl-dot" :style="{ background: stage.color, borderColor: stage.color }"></div>
                <div class="tl-card">
                  <div class="tl-year" :style="{ color: stage.color }">{{ ev.year }}</div>
                  <h3 class="tl-title">{{ ev.title }}</h3>
                  <p class="tl-desc">{{ ev.desc }}</p>
                  <div v-if="ev.images && ev.images.length" class="tl-images">
                    <figure v-for="(src, idx) in ev.images" :key="idx" class="tl-figure">
                      <img :src="assetUrl(src)" :alt="`${ev.title}-${idx+1}`" loading="lazy" class="lazy-img" @load="onImgLoad" />
                      <figcaption v-if="ev.caption && idx === ev.images.length - 1">{{ ev.caption }}</figcaption>
                    </figure>
                  </div>
                  <div v-if="ev.legal" class="tl-legal">
                    <span class="legal-tag">法治背景</span>
                    <span class="legal-text">{{ ev.legal }}</span>
                  </div>
                  <div v-if="ev.refs && ev.refs.length" class="tl-refs">
                    <span class="refs-label">参考来源：</span>
                    <a v-for="(r, ri) in ev.refs" :key="ri" :href="r.url" target="_blank" rel="noopener noreferrer" class="ref-link">{{ r.label }}</a>
                  </div>
                </div>
              </article>
            </div>
            <!-- 右列 -->
            <div class="timeline-col timeline-col--right">
              <article v-for="(ev, i) in splitEvents(stage.events).right" :key="i * 2 + 1" class="timeline-item">
                <div class="tl-dot" :style="{ background: stage.color, borderColor: stage.color }"></div>
                <div class="tl-card">
                  <div class="tl-year" :style="{ color: stage.color }">{{ ev.year }}</div>
                  <h3 class="tl-title">{{ ev.title }}</h3>
                  <p class="tl-desc">{{ ev.desc }}</p>
                  <div v-if="ev.images && ev.images.length" class="tl-images">
                    <figure v-for="(src, idx) in ev.images" :key="idx" class="tl-figure">
                      <img :src="assetUrl(src)" :alt="`${ev.title}-${idx+1}`" loading="lazy" class="lazy-img" @load="onImgLoad" />
                      <figcaption v-if="ev.caption && idx === ev.images.length - 1">{{ ev.caption }}</figcaption>
                    </figure>
                  </div>
                  <div v-if="ev.legal" class="tl-legal">
                    <span class="legal-tag">法治背景</span>
                    <span class="legal-text">{{ ev.legal }}</span>
                  </div>
                  <div v-if="ev.refs && ev.refs.length" class="tl-refs">
                    <span class="refs-label">参考来源：</span>
                    <a v-for="(r, ri) in ev.refs" :key="ri" :href="r.url" target="_blank" rel="noopener noreferrer" class="ref-link">{{ r.label }}</a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- 页脚尾注 -->
    <section class="history-footer">
      <div class="container">
        <div class="footer-line"></div>
        <p class="footer-quote">
          "绿水青山就是金山银山"
        </p>
        <p class="footer-note">
          本栏目内容综合自人民网、生态环境部、中央人民政府、中国人大网、最高法、外交部等权威公开资料整理，仅供教学展示使用。
        </p>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

// ==================== 变量 ====================
$stage-nav-h: 72px;

// ==================== Hero ====================
.history-page {
  background-color: $color-bg;
  min-height: 100vh;
  padding-top: $navbar-height;
  color: $color-text-regular;
  font-family: $font-sans;
}

.hero {
  position: relative;
  padding: $spacing-2xl 0 $spacing-xl;
  background:
    radial-gradient(circle at 15% 20%, rgba(90,155,110,0.12), transparent 45%),
    radial-gradient(circle at 85% 80%, rgba(201,169,97,0.10), transparent 50%),
    linear-gradient(180deg, #fff9ee 0%, $color-bg 100%);
  border-bottom: 1px solid $color-border;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      repeating-linear-gradient(90deg, rgba(45,90,61,0.03) 0, rgba(45,90,61,0.03) 1px, transparent 1px, transparent 80px),
      repeating-linear-gradient(0deg, rgba(201,169,97,0.03) 0, rgba(201,169,97,0.03) 1px, transparent 1px, transparent 80px);
    pointer-events: none;
  }
}
.hero-inner { position: relative; text-align: center; }
.hero-label {
  font-size: $font-size-xs; letter-spacing: 6px; color: $color-gold-dark;
  margin-bottom: $spacing-md; font-weight: 600;
}
.hero-title {
  font-family: $font-serif;
  font-size: clamp(32px, 5vw, 56px);
  color: $color-primary-dark;
  letter-spacing: 4px;
  margin: 0 0 $spacing-sm;
  font-weight: 700;
}
.hero-sub {
  font-family: $font-serif;
  font-size: $font-size-lg;
  color: $color-primary-light;
  letter-spacing: 3px;
  margin: 0 0 $spacing-lg;
}
.hero-line {
  width: 80px; height: 2px; margin: 0 auto $spacing-lg;
  background: linear-gradient(90deg, transparent, $color-gold, transparent);
}
.hero-desc {
  max-width: 860px; margin: 0 auto;
  font-size: $font-size-base;
  color: $color-text-regular;
  line-height: 2;
  letter-spacing: 0.5px;
}

// ==================== 阶段导航 Chip ====================
.stage-nav {
  display: grid;
  grid-template-columns: 1fr;
  gap: $spacing-sm;
  padding: $spacing-xl $spacing-lg;
  @include mixins.md-up {
    grid-template-columns: repeat(4, 1fr);
    padding: $spacing-xl $spacing-lg $spacing-md;
  }
}
.stage-chip {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 4px;
  padding: $spacing-md;
  border: 2px solid;
  border-radius: $radius-md;
  background: $color-bg-white;
  text-decoration: none;
  transition: all $transition-base;
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 18px rgba(26, 60, 46, 0.12);
  }
}
.chip-index {
  font-family: $font-serif;
  font-size: $font-size-xl; font-weight: 700;
}
.chip-title {
  font-size: $font-size-sm; font-weight: 600; letter-spacing: 1px;
}
.chip-period {
  font-size: $font-size-xs; opacity: 0.7; letter-spacing: 1px;
}

// ==================== 主内容容器 ====================
.history-main {
  padding: $spacing-lg $spacing-lg $spacing-2xl;
  @include mixins.md-up { padding: $spacing-xl $spacing-lg $spacing-2xl; }
}

.stage-section { margin-bottom: $spacing-2xl; scroll-margin-top: calc(#{$navbar-height} + 20px); }

// ==================== 阶段标题 ====================
.stage-header {
  display: flex; align-items: center; gap: $spacing-md;
  padding: $spacing-md 0; margin-bottom: $spacing-xl;
  border-bottom: 3px solid;
}
.stage-index {
  width: 56px; height: 56px; border-radius: 50%;
  color: $color-text-on-dark;
  font-family: $font-serif; font-size: 26px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 6px 14px rgba(0,0,0,0.10);
  flex-shrink: 0;
}
.stage-head { flex: 1; min-width: 0; }
.stage-title {
  margin: 0;
  font-family: $font-serif;
  font-size: clamp(22px, 3vw, 30px);
  color: $color-primary-dark;
  letter-spacing: 2px;
}
.stage-period {
  font-size: $font-size-sm; letter-spacing: 2px; font-weight: 600;
  margin-top: 4px;
}

// ==================== Timeline ====================
.timeline {
  position: relative;
  padding: $spacing-md 0;
}
.timeline-line {
  position: absolute;
  left: 11px; top: 0; bottom: 0;
  width: 2px; opacity: 0.3;
  z-index: 1;
  @include mixins.md-up {
    left: 50%; transform: translateX(-50%);
  }
}
// 双列容器 —— 桌面端左右独立流动，移动端单列
.timeline-cols {
  position: relative;
  z-index: 2;
  @include mixins.md-up {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
  }
}
.timeline-col {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
  @include mixins.md-up {
    flex: 1;
    min-width: 0;
    &--left { padding-right: 36px; }
    &--right { padding-left: 36px; margin-top: 100px; }
  }
}
.timeline-item {
  position: relative;
  // 移动端：所有卡片在轴线右侧
  padding-left: 36px;
  @include mixins.md-up {
    padding-left: 0;
  }
}
.tl-dot {
  position: absolute;
  left: 4px; top: 14px;
  width: 14px; height: 14px;
  border-radius: 50%;
  border: 3px solid $color-bg;
  box-sizing: content-box;
  z-index: 3;
  @include mixins.md-up {
    top: 10px;
    // 左列：圆点在卡片右边缘（中轴线侧）
    .timeline-col--left & {
      left: auto;
      right: -43px;
    }
    // 右列：圆点在卡片左边缘（中轴线侧）
    .timeline-col--right & {
      left: -43px;
    }
  }
}
.tl-card {
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  padding: $spacing-md $spacing-lg;
  box-shadow: 0 4px 14px rgba(26, 60, 46, 0.06);
  transition: all $transition-base;
  position: relative;
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 28px rgba(26, 60, 46, 0.10);
  }
  // 移动端：箭头指向左侧轴线
  &::before {
    content: '';
    position: absolute;
    top: 18px; left: -7px;
    width: 12px; height: 12px;
    background: $color-bg-white;
    border-left: 1px solid $color-border-light;
    border-bottom: 1px solid $color-border-light;
    transform: rotate(45deg);
  }
  @include mixins.md-up {
    &::before { display: none; }
    // 左列卡片：箭头在右侧指向中轴线
    .timeline-col--left &::before {
      display: block;
      top: 14px; left: auto; right: -7px;
      width: 12px; height: 12px;
      border-left: none; border-bottom: none;
      border-right: 1px solid $color-border-light;
      border-top: 1px solid $color-border-light;
    }
    // 右列卡片：箭头在左侧指向中轴线
    .timeline-col--right &::before {
      display: block;
      top: 14px; left: -7px; right: auto;
      width: 12px; height: 12px;
      border-right: none; border-top: none;
      border-left: 1px solid $color-border-light;
      border-bottom: 1px solid $color-border-light;
    }
  }
}
.tl-year {
  font-family: $font-serif;
  font-size: $font-size-2xl;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 4px;
}
.tl-title {
  margin: 0 0 $spacing-sm;
  font-size: $font-size-lg;
  color: $color-text;
  font-weight: 700;
  line-height: 1.5;
}
.tl-desc {
  margin: 0 0 $spacing-md;
  font-size: $font-size-base;
  color: $color-text-regular;
  line-height: 1.9;
  letter-spacing: 0.3px;
}

// 图片
.tl-images {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-sm;
  margin: $spacing-sm 0 $spacing-md;
  @include mixins.mobile-only {
    grid-template-columns: 1fr;
  }
  &:has(> :last-child:nth-child(odd)) {
    .tl-figure:last-child { grid-column: 1 / -1; }
  }
  &:has(> :only-child) {
    grid-template-columns: 1fr;
  }
}
.tl-figure {
  margin: 0;
  border: 1px solid $color-border-light;
  border-radius: $radius-sm;
  overflow: hidden;
  background: #fafaf6;
  img {
    display: block; width: 100%; height: auto;
    max-height: 260px; object-fit: contain;
    background: #fff;
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  figcaption {
    padding: $spacing-xs $spacing-sm;
    font-size: $font-size-xs;
    color: $color-text-light;
    text-align: center;
    background: $color-bg;
    border-top: 1px solid $color-border-light;
  }
}

// 法治背景
.tl-legal {
  margin: $spacing-sm 0;
  padding: $spacing-sm $spacing-md;
  border-left: 3px solid $color-gold;
  background: linear-gradient(90deg, rgba(201,169,97,0.07), transparent);
  border-radius: 0 $radius-sm $radius-sm 0;
  display: flex; gap: $spacing-sm; align-items: flex-start;
  .legal-tag {
    flex-shrink: 0;
    display: inline-block;
    padding: 2px 8px;
    background: $color-gold;
    color: #fff;
    font-size: $font-size-xs;
    border-radius: $radius-sm;
    font-weight: 600;
    letter-spacing: 1px;
    margin-top: 2px;
  }
  .legal-text {
    flex: 1;
    font-size: $font-size-sm;
    line-height: 1.9;
    color: $color-text-regular;
  }
}

// 参考来源
.tl-refs {
  margin-top: $spacing-sm;
  padding-top: $spacing-sm;
  border-top: 1px dashed $color-border-light;
  font-size: $font-size-xs;
  color: $color-text-light;
  display: flex; flex-wrap: wrap; align-items: center;
  gap: $spacing-xs $spacing-md;
}
.refs-label { color: $color-text-light; }
.ref-link {
  color: $color-primary-light;
  text-decoration: none;
  transition: color $transition-base;
  &:hover { color: $color-primary-dark; text-decoration: underline; }
}

// ==================== Footer ====================
.history-footer {
  padding: $spacing-2xl 0 $spacing-2xl;
  background: linear-gradient(180deg, $color-bg 0%, rgba(45,90,61,0.08) 100%);
  text-align: center;
}
.footer-line {
  width: 120px; height: 1px; margin: 0 auto $spacing-xl;
  background: linear-gradient(90deg, transparent, $color-gold, transparent);
}
.footer-quote {
  font-family: $font-serif;
  font-size: clamp(20px, 3vw, 26px);
  color: $color-primary-dark;
  letter-spacing: 3px;
  margin: 0 0 $spacing-md;
  font-weight: 600;
}
.footer-note {
  max-width: 760px; margin: 0 auto;
  font-size: $font-size-xs; color: $color-text-light; line-height: 1.8;
}
</style>
