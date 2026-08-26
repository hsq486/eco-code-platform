// 生态普法资源库配置
// 字段说明：
//  sections: 7 类总配置，enabled=true 才在页面渲染
//  resourceLibraryData: 每条资源，根据 section 字段归属对应类别
//  questions: 仅互动题库（section='quizzes'）需要，用于在线答题

export const resourceSections = [
  {
    id: 'posters',
    title: '普法海报',
    enTitle: 'Law Popularization Posters',
    sub: '面向社区、校园、企业的视觉化普法物料，免费下载用于各类普法宣传活动。',
    enabled: true,
  },
  {
    id: 'quizzes',
    title: '互动题库',
    enTitle: 'Interactive Quiz',
    sub: '普法知识自测答题，即时评分查看解析，支持下载题库文档。',
    enabled: true,
  },
  {
    id: 'videos',
    title: '微视频',
    enTitle: 'Micro Videos',
    sub: '',
    enabled: false,
  },
  {
    id: 'comics',
    title: '数字漫画',
    enTitle: 'Digital Comics',
    sub: '',
    enabled: false,
  },
  {
    id: 'lessons',
    title: '课程教案',
    enTitle: 'Lesson Plans',
    sub: '',
    enabled: false,
  },
  {
    id: 'case-materials',
    title: '案例教学材料',
    enTitle: 'Case Teaching Materials',
    sub: '',
    enabled: false,
  },
  {
    id: 'manuals',
    title: '普法手册',
    enTitle: 'Law Popularization Manuals',
    sub: '',
    enabled: false,
  },
]

// 工具：A=0/B=1/C=2/D=3 的字母→索引映射
const letterToIndex = (ch) => ({ A: 0, B: 1, C: 2, D: 3 }[ch?.toUpperCase?.()] ?? -1)

// 互动题库：19 题（单选 14 + 判断 5），来自 互动题库.docx
const quizQuestions = [
  // ===== 单选题 1-14 =====
  {
    type: 'single',
    stem: '世界环境日为每年的？',
    options: ['3月24日', '4月22日', '6月5日', '7月11日'],
    answer: letterToIndex('C'),
  },
  {
    type: 'single',
    stem: '以下哪项不属于低碳出行？',
    options: ['步行', '骑自行车', '开私家车', '乘公共交通'],
    answer: letterToIndex('C'),
  },
  {
    type: 'single',
    stem: '以下哪种做法体现了"光盘行动"？',
    options: ['多点菜以示大方', '剩菜打包', '浪费食物', '点菜越多越好'],
    answer: letterToIndex('B'),
  },
  {
    type: 'single',
    stem: '全国生态日是哪一天？',
    options: ['6月5日', '8月15日', '3月12日', '4月22日'],
    answer: letterToIndex('B'),
  },
  {
    type: 'single',
    stem: '《中华人民共和国生态环境法典》于何时正式施行？',
    options: ['2025年8月15日', '2026年8月15日', '2026年6月5日', '2025年6月5日'],
    answer: letterToIndex('B'),
  },
  {
    type: 'single',
    stem: '以下哪种做法有利于环境保护？',
    options: ['工业废水处理达标后再排放', '大量使用化肥和农药', '生活垃圾集中露天焚烧', '废旧电池深埋土壤'],
    answer: letterToIndex('A'),
  },
  {
    type: 'single',
    stem: '韶关市的"市树"是？',
    options: ['樟树', '杨树', '榕树', '银杏树'],
    answer: letterToIndex('A'),
  },
  {
    type: 'single',
    stem: '以下属于可再生能源的是？',
    options: ['煤炭', '石油', '太阳能', '天然气'],
    answer: letterToIndex('C'),
  },
  {
    type: 'single',
    stem: '节约用电的做法是？',
    options: ['夏天空调温度设置低于16℃', '随手关灯', '电器长期待机', '白天开灯'],
    answer: letterToIndex('B'),
  },
  {
    type: 'single',
    stem: '以下哪种行为有利于保护水资源？',
    options: ['向河流倾倒垃圾', '节约用水', '大量使用含磷洗衣粉', '乱排工业废水'],
    answer: letterToIndex('B'),
  },
  {
    type: 'single',
    stem: '"绿水青山就是金山银山"强调的是什么？',
    options: ['经济发展最重要', '生态保护与经济发展可以共赢', '先污染后治理', '环境保护与经济发展无关'],
    answer: letterToIndex('B'),
  },
  {
    type: 'single',
    stem: '广东省红树林面积最大的城市是？',
    options: ['广州', '深圳', '湛江', '珠海'],
    answer: letterToIndex('C'),
  },
  {
    type: 'single',
    stem: '以下哪种方式属于绿色出行？',
    options: ['搭乘公共交通', '开私家车', '打出租车', '租燃油车'],
    answer: letterToIndex('A'),
  },
  {
    type: 'single',
    stem: '保护生物多样性的意义是？',
    options: ['维持生态平衡', '提供更多食物', '美化环境', '以上都是'],
    answer: letterToIndex('D'),
  },
  // ===== 判断题 16-20（跳过 15，与原文档一致） =====
  {
    type: 'judge',
    stem: '植树造林有助于改善空气质量。',
    answer: true,
  },
  {
    type: 'judge',
    stem: '垃圾分类对环境保护没有实际意义。',
    answer: false,
  },
  {
    type: 'judge',
    stem: '红树林被称为"海上森林"，具有重要的生态价值。',
    answer: true,
  },
  {
    type: 'judge',
    stem: '节约用水是每个人都应该养成的良好习惯。',
    answer: true,
  },
  {
    type: 'judge',
    stem: '生态环境法典是我国第一部以"法典"命名的法律。',
    answer: false,
  },
]

export const resourceLibraryData = [
  // ==================== 普法海报 ====================
  {
    id: 'p1',
    section: 'posters',
    typeLabel: '普法海报',
    title: '守护绿水青山 · 共建美丽中国',
    desc: '竖版 A2 海报，采用绿水青山国风插画风格，提炼法典六大基本原则，适合社区宣传栏张贴。',
    source: '生态环境法典数字传播平台',
    format: 'JPG',
    size: '4.2 MB',
    cover: '/resources/posters/poster-1.jpg',
    file: '/resources/posters/poster-1.jpg',
  },
  {
    id: 'p2',
    section: 'posters',
    typeLabel: '普法海报',
    title: '全国生态日 8·15 主题海报',
    desc: '2026 年全国生态日主题海报，突出法典施行与全民绿色行动号召，适合校园与公共场所展示。',
    source: '生态环境法典数字传播平台',
    format: 'JPG',
    size: '3.8 MB',
    cover: '/resources/posters/poster-2.jpg',
    file: '/resources/posters/poster-2.jpg',
  },

  // ==================== 互动题库 ====================
  {
    id: 'q1',
    section: 'quizzes',
    typeLabel: '互动题库',
    title: '生态普法互动题库 · 公民常识篇',
    desc: '收录单选题 14 道 + 判断题 5 道，共 19 题。覆盖环保常识、法典施行日期、全国生态日、广东生态特色等核心考点。',
    source: '生态环境法典数字传播平台',
    format: 'DOCX',
    size: '18 题',
    cover: '',
    file: '/resources/quizzes/互动题库.docx',
    questions: quizQuestions,
  },
]

// ========== 更多资料下载（不展示卡片，仅提供下载入口） ==========
// 单文件项：{ id, label, format, file, fileName }
// 多文件项：{ id, label, format, files: [{ name, file }] }
export const extraDownloads = [
  {
    id: 'manual',
    label: '普法宣传手册',
    format: 'PDF',
    file: '/resources/manuals/普法宣传手册.pdf',
    fileName: '普法宣传手册.pdf',
  },
  {
    id: 'lesson',
    label: '课程教案',
    format: 'DOCX',
    file: '/resources/lessons/生态法治夏令营系列课程教案.docx',
    fileName: '生态法治夏令营系列课程教案.docx',
  },
  {
    id: 'videos',
    label: '微视频',
    format: 'MP4',
    files: [
      { name: '鄱湖精灵 01 · 畅游鄱阳湖', file: '/resources/videos/鄱湖精灵-01-畅游鄱阳湖.mp4' },
      { name: '鄱湖精灵 02 · 家园保卫战', file: '/resources/videos/鄱湖精灵-02-家园保卫战.mp4' },
      { name: '鄱湖精灵 03 · 勇敢大营救', file: '/resources/videos/鄱湖精灵-03-勇敢大营救.mp4' },
      { name: '鄱湖精灵 04 · 鄱湖保护令', file: '/resources/videos/鄱湖精灵-04-鄱湖保护令.mp4' },
      { name: '鄱湖精灵 05 · 希宝出生记', file: '/resources/videos/鄱湖精灵-05-希宝出生记.mp4' },
      { name: '小山小水 · 生物多样性', file: '/resources/videos/小山小水-生物多样性.mp4' },
    ],
  },
]
