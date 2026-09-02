// ============================================================
// 关于我们页面内容配置
// 数据来源：《关于我们.docx》
// 图片位于 public/images/about/，引用时需经 assetUrl() 拼接部署前缀
// ============================================================

// ---------- 项目介绍 ----------
export const projectIntro = {
  title: '项目介绍',
  enTitle: 'PROJECT INTRODUCTION',
  // 产品介绍正文
  intro:
    '项目以生态环境法典为核心，通过数字展陈的"认知触达"、互动参与的"交互触达"和生态系统DIY的"感官触达"，构建线上线下协同、数字实体融合的立体化生态法治普法新模式。',
}

// ---------- 项目设计：一核、两翼、三维、四进、五模块 ----------
export const projectDesign = {
  title: '项目设计',
  enTitle: 'PROJECT DESIGN',
  sub: '"一核、两翼、三维、四进、五模块"体系',
  layers: [
    {
      key: 'one',
      label: '一核',
      desc: '生态环境法典',
      items: [],
    },
    {
      key: 'two',
      label: '两翼',
      desc: '',
      items: [
        { name: '数字交互' },
        { name: '实体体验' },
      ],
    },
    {
      key: 'three',
      label: '三维',
      desc: '',
      items: [
        { name: '认知触达' },
        { name: '交互触达' },
        { name: '感官触达' },
      ],
    },
    {
      key: 'four',
      label: '四进',
      desc: '',
      items: [
        { name: '乡村' },
        { name: '社区' },
        { name: '校园' },
        { name: '企业' },
      ],
    },
    {
      key: 'five',
      label: '五模块',
      desc: '',
      items: [
        { name: '可视化' },
        { name: '互动化' },
        { name: '具象化' },
        { name: '场景化' },
        { name: '科学化' },
      ],
    },
  ],
}

// ---------- 荣誉墙 ----------
export const honorWall = {
  title: '所获荣誉',
  enTitle: 'HONORS & AWARDS',
  groups: [
    {
      id: 'pioneer',
      name: '国家级立项',
      icon: 'flag',
      items: [
        {
          title: '共青团中央"法治中国青春行"国家级立项',
          sub: '2026年度暑期社会实践活动入选团队',
          img: '/images/about/honor-pioneer.png',
        },
      ],
    },
    {
      id: 'papers',
      name: '学术论文',
      icon: 'paper',
      items: [
        {
          title: '《生态环境法典》背景下土壤污染防治的法律衔接困境与纾解',
          sub: '《社科前沿》用稿通知 · 2026年第12期',
          img: '/images/about/paper-1.png',
        },
        {
          title: '《生态环境法典》背景下碳排放权交易制度的转型与重构',
          sub: '《经济管理论坛》用稿通知 · 2026年第6期',
          img: '/images/about/paper-2.png',
        },
      ],
    },
    {
      id: 'praises',
      name: '表扬信',
      icon: 'letter',
      items: [
        {
          title: '表扬信 · 佛山市三水区西南街道办事处',
          sub: '2026年7月',
          img: '/images/about/praise-1.jpg',
        },
        {
          title: '表扬信 · 佛山市三水区普法办公室',
          sub: '2026年7月',
          img: '/images/about/praise-2.jpg',
        },
        {
          title: '感谢信 · 佛山市禅城区祖庙街道塔坡社区居民委员会',
          sub: '2026年7月',
          img: '/images/about/praise-3.jpg',
        },
        {
          title: '表扬信 · 佛山市禅城区祖庙街道社区居民委员会',
          sub: '2026年7月',
          img: '/images/about/praise-4.jpg',
        },
        {
          title: '表扬信 · 佛山市高明区明城镇文典村村民委员会',
          sub: '2026年7月',
          img: '/images/about/praise-5.jpg',
        },
      ],
    },
  ],
}

// ---------- 特色优势 ----------
export const advantages = {
  title: '特色优势',
  enTitle: 'OUR ADVANTAGES',
  items: [
    {
      icon: 'method',
      title: '方法手段创新',
      desc: '突破传统单向说教，构建"线上数字交互 + 线下具身体验"的认知触达、交互触达、感官触达的普法新路径。',
    },
    {
      icon: 'subject',
      title: '学科融合创新',
      desc: '以法学为内核，融合传播学、数字媒体技术与生态学，打造跨学科协同服务社会的新范例。',
    },
    {
      icon: 'research',
      title: '研究视角创新',
      desc: '引入计划行为理论与 Logit 回归模型，通过定量实证分析，科学验证普法模式的实际成效。',
    },
  ],
}

// ---------- 媒体报道 ----------
// url 为报道原文链接，为空字符串时页面不显示"访问原文"按钮，可后续补充
export const mediaReports = {
  title: '相关报道',
  enTitle: 'MEDIA COVERAGE',
  sub: '相关成果获多地政府认可，受到多家主流媒体报道',
  outlets: ['新华网', '中国网', '佛山日报', '南方Plus', '南方农村报', '金羊网', '广东法学会'],
  items: [
    {
      media: '中国网',
      title: '对话基层治理骨干 以法治赋能乡村振兴路',
      date: '2026-08-10',
      img: '/images/about/news-china-1.jpg',
      url: '',
    },
    {
      media: '中国网·高校中国',
      title: '"法润乡兴"实践团深入文典村，以法治助力乡村振兴',
      date: '2026-08',
      img: '/images/about/news-china-2.jpg',
      url: '',
    },
    {
      media: '中华网',
      title: '对话基层治理骨干 以法治赋能乡村振兴路',
      date: '2026-08-10',
      img: '/images/about/news-china-3.jpg',
      url: '',
    },
    {
      media: '金羊网',
      title: '生态法治理念送到"家门口"！进村普法，华农在行动',
      date: '2026-08-13',
      img: '/images/about/news-jinyang.jpg',
      url: 'https://news.ycwb.com/ikimvkctjh/content_54267505.htm',
    },
    {
      media: '南方Plus',
      title: '生态法治理念送到"家门口"！进村普法，华农在行动',
      date: '2026-07-28',
      img: '/images/about/news-nanfang.jpg',
      url: 'https://static.nfnews.com/content/202607/28/c12669501.html?date=&layer=2&from=weChatMessage',
    },
    {
      media: '佛山+',
      title: '法治护航助耕暖心，三水探索"政村校"联动普法新路',
      date: '2026-07-23',
      img: '/images/about/news-foshan.jpg',
      url: 'https://content.foshanplus.com/newsDetails.html?newsId=1050403&utm_source=fsios&utm_medium=news&utm_campaign=context&utm_term=1050403&time=1784895111520',
    },
  ],
}
