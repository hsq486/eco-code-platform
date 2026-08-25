<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import ChinaMap from '@/components/ChinaMap.vue'
import GuangdongMap from '@/components/GuangdongMap.vue'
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

// ============================================================
// 广东地方实践案例 —— 21个地级市
// 数据来源：21个地区实践案例.docx
// 案例ID 与城市映射见 caseCityMap（city 名与 guangdong.json 一致）
// ============================================================
const gdCases = [
  {
    id: 101,
    region: '广东省广州市',
    title: '法典施行首日交出"碳汇+司法"创新答卷',
    desc: '2026年8月15日《生态环境法典》施行当天，广州以两项创新实践交出答卷——南沙红树林碳汇司法认购与增城林业碳汇替代修复，为全国提供可复制、可推广的"广州样本"。法典首次在法律层面确立"原地原样修复为主、替代性修复为辅"修复责任体系，为碳汇用于损害赔偿替代修复提供上位法依据。法典实施前夕，白云分局适用法典查处三个工地违法使用高排放非道路移动机械案，依"从旧兼从轻"原则将处罚从每案2万元调整为每台5000元；花都分局查处违法贮存危废案，罚款从十万元以上调整为五万至二十万元。8月21日，南沙启动"零碳生活示范区"建设，打造"源网荷储"协同的绿色能源循环体系；十八罗汉山百亩生态公益林同步揭牌，成为南沙首个常态化生态环境普法教育阵地和替代修复实践基地。海珠区同步落地生态环境普法进机关、进商户、进校园等系列活动。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 102,
    region: '广东省深圳市',
    title: '以典为纲绘就绿美深圳法治底色',
    desc: '8月15日法典施行当日，深圳大鹏管理局立案查处全市首宗涉海环境案件，利用无人机锁定工地油污洒漏。深圳市生态环境法典宣传月暨全国生态日宣传活动在宝安区湾区之眼盛大启动，以专家普法、案例分享、互动市集等多元形式拉开宣传月序幕。全市各区的环境教育基地、自然学校等开展了精彩纷呈的主题活动，现场设置生态普法魔术表演、专家讲解法典及15个主题展位，让市民在沉浸式体验中深入学习法典知识。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 103,
    region: '广东省珠海市',
    title: '"小手拉大手"普法与蓝碳司法创新',
    desc: '8月15日，"深化改革添动力 法典护航美丽中国"2026年全国生态日宣传主题活动在珠海规划展览馆开展，50余组亲子家庭共100余人走进广东省环境教育基地，感受珠海从边陲小镇到现代化滨海花园城市的华丽蝶变。活动设置普法讲座、线上知识问答和线下竞赛互动摊位，中小学生在趣味竞技中读懂法典。珠海法院"技术调查官+蓝碳认购"机制助力海岛生态修复案入选广东高院典型案例，斗门法院引入专家担任技术调查官，引导责任人认购红树林蓝碳进行替代性修复。横琴粤澳深度合作区成立五周年之际，以"法典护绿 碳惠琴澳"为主题在横琴国家湿地公园举办宣传活动。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 104,
    region: '广东省汕头市',
    title: '百年公园里的"移动新闻发布厅"',
    desc: '8月15日法典施行当天，汕头在中山公园举办"\'法\'护绿水青山，\'典\'亮美好生活"主题宣传活动，首次把"移动新闻发布厅"搬进百年公园，将生态环境成果展示在市民"家门口"。三大主题展区同步开放，吸引市民游客穿梭参与；"绿色餐饮 志愿同行"行动同步展开，多支志愿者小队走向周边商户倡导光盘行动和绿色消费理念。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 105,
    region: '广东省佛山市',
    title: '企业超前实践与法院典型案例发布',
    desc: '佛山绿能环保有限公司在法典施行前已以"标准、转型、创新、开放"四重先行实践交出答卷——配置五级烟气净化系统，排放指标长期优于国家标准与欧盟参考限值，实现生产废水零外排。8月13日，佛山中院发布五起典型案例，其中李某某等六人跨省非法开采稀土矿造成生态环境损害325万余元，法院以非法采矿罪判处有期徒刑三年至三年五个月不等。8月14日，顺德分局以普法实践与科普互动双轮驱动开展系列活动，成立生态环境法典普法宣讲团。三水分局开展企业合规宣讲，以偷排1587万、跨省倾倒4800吨垃圾等典型案例对照法典六类高发违法情形。生态研学公益活动在佛山市野生动物救护中心和云勇林场开展，实现"法治教育+自然体验+志愿服务"有机融合。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 106,
    region: '广东省韶关市',
    title: '"零碳丹霞"成果首发与全链条法治保护',
    desc: '8月15日法典施行当天，韶关全国生态日宣传活动在丹霞山国家级自然保护区举行，现场首发"零碳丹霞"成果，设置生态环境法典学堂，通过有奖问答、互动游戏等形式引导孩子们争当"法典小卫士"。韶关立足北部生态发展区功能定位，围绕"前端立法织笼、中端执法拧绳、末端司法修复"三个环节，形成了一批具有粤北辨识度的制度成果。在全省首创"五长"协作机制基础上纳入田长制，升级为"林长、河长、田长、警长、检察长、法院院长"六长共治。韶关中院"一三五"司法护绿体系入选中国改革年度典型案例，近三年办理公益诉讼案件544件，追偿损失3.17亿余元。自2026年5月1日起，韶关市环境资源案件实行集中管辖和归口办理。检察机关运用卫星遥感、无人机航拍、取样检测等多维手段办理曲江区乌石镇非法采矿行政公益诉讼案。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 107,
    region: '广东省河源市',
    title: '"河力护源"一周年与三地法院跨域协作',
    desc: '8月13日，在法典即将施行之际，韶关、河源、惠州三地中级人民法院在河源共同签署协作协议，以跨域司法协同之力共同守护粤港澳大湾区重要"生命水塔"——万绿湖。协议确立生态优先等四项原则，建立线索移送、会商研判等源头防控机制，创新"湖长+林长+法官"协同模式。8月15日法典施行当天，河源举办"\'法\'护绿水青山 \'典\'亮美好生活"全国生态日暨"河力护源"一周年志愿服务主题活动，120余名志愿者齐聚万绿湖畔，通过普法宣讲、成果展示、清漂净滩等系列行动守护碧水青山。自2025年8月启动以来，河源出台五年行动方案，构建"1+6+7+12+N"志愿服务体系，成立万绿湖生态环境志愿服务协会，吸纳会员单位60余家，组建6支专业化队伍。《河源市新丰江水库水质保护条例》于2026年3月正式施行，《河源市农村生活垃圾治理条例》于8月20日发布。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 108,
    region: '广东省梅州市',
    title: '法典施行前夕发布7个典型案例',
    desc: '8月13日，梅州中院在法典施行前夕发布7个生态环境保护典型案例，涵盖惩治非法采矿犯罪、补植复绿促生态修复、噪声污染纠纷、督促行政机关依法履职等多个方面。其中姚某等6人非法开采稀土案，破坏稀土氧化物114.63吨、价值2584.57万元，被判处有期徒刑五年六个月至二年三个月不等；某建材公司和陈某等7人污染环境系列案中，法院发出司法建议推动当地政府将危废日常监管纳入"双随机、一公开"；梁某失火案适用"补植复绿"方式修复生态。2023年以来，梅州法院判令16人以补植复绿、劳务代偿履行修复义务，判决承担生态环境损害赔偿费用2991.4万余元。法典施行后，平远县开展普法现场活动，以典型案例宣讲让法典精神深入人心。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 109,
    region: '广东省惠州市',
    title: '全链条司法保护体系与红树林修复基地',
    desc: '惠州法院积极构建"专业审判、实质修复、协同共治、源头预防"全链条生态环境司法保护体系。推行环境资源刑事、民事、行政案件"三合一"审理模式。2025年8月，惠州中院与市生态环境局、市林业局等部门签署备忘录，在惠东好招楼湿地公园建立集替代修复、补植复绿、法治教育于一体的惠州市红树林生态环境司法保护修复实践基地。8月13日，韶关、河源、惠州三地中院签署环万绿湖流域生态保护司法协作协议。惠东县东山海片区海洋生态保护修复工程包括沙滩修复长度7公里等。最高人民法院14日发布的海洋生态环境司法保护典型案例中，涉及惠东海龟国家级自然保护区。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 110,
    region: '广东省汕尾市',
    title: '462公顷"海上森林"成型与法治引领湖泊治理',
    desc: '汕尾海丰国际重要湿地红树林营造项目顺利通过阶段性验收，昔日广袤的滨海滩涂已蜕变为总面积达462公顷郁郁葱葱、连绵成片的"海上森林"。大湖镇依托红树林种养耦合技术盘活养殖塘，针对历史遗留违规养殖合同问题累计清理95份，成功获得国家开发银行2.4亿元贷款支持。当地依托《汕尾市品清湖环境保护条例》，建立多部门常态化联席会议机制，推进排污口整治、淤泥清理、水产养殖清退、红树林修复等生态工程。陆河县37个村完成林业碳汇二次交易，全市累计碳汇交易收益超1000万元。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 111,
    region: '广东省东莞市',
    title: '电镀基地损害赔偿案入选全国十大案例',
    desc: '8月15日法典正式施行之日，最高人民法院联合生态环境部、最高人民检察院发布"推动生态环境损害赔偿制度改革进程的十大案例"，东莞市人民检察院支持东莞市生态环境局对某电镀基地多家企业开展生态环境损害赔偿案入选。该案在探索历史型、叠加型环境污染案件调查评估、以案件办理带动区域环境整治等方面具有创新性。同日，"生态赋能东莞，志愿点亮未来"全国生态日守护志愿活动在同沙湖城市公园开展。东莞正以法典引领工业固废治理提质增效，推动实现"法治化引领、数字化赋能、产业化支撑"。《东莞市挥发性有机物污染防治条例》于2026年5月1日正式施行。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 112,
    region: '广东省中山市',
    title: '300多条黑臭河涌蝶变与法典宣贯热潮',
    desc: '8月15日法典施行当天，中山市生态环境局法规与宣教科副科长张阳表示，法典进一步压实了排污单位责任，为中山生态治理划定了更明确的底线。目前，中山市300多条严重黑臭河涌蝶变为美丽河、生态河、经济河、文旅河、幸福河，香山湾成功入选第二批广东省美丽海湾名录库。法典施行前夕，中山中院发布5件环境资源审判典型案例，覆盖水污染、餐饮油烟污染、跨区域非法填埋固废等。横栏镇联合永兴水务公司开展生态研学实践活动，30余名少年儿童化身小"管"家探索地下管网；三乡镇开展全国生态日普法宣传，针对垃圾分类、绿色消费、餐饮油烟管控、广场噪声治理等民生法条展开科普。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 113,
    region: '广东省江门市',
    title: '川岛岸线复绿与执法技能竞赛',
    desc: '在法典表决通过之际，江门台山川岛海岸线违规建筑被依法清理并实施生态复绿，执行员结合法典新规将林地保护的刚性要求与违规后果向群众讲明——违规占用林地不仅要拆，情节严重的还要担刑责。8月11日，市生态环境局联合主办2026年生态文明宣讲进企业活动。江门举办生态环境执法技能竞赛，立足法典实施衔接需要，推动执法人员深学细悟法典，精准把握执法流程与取证规范。新会区依据法典等规定对潭江流域水产养殖用水实施管控。鹤山分局组织开展"生态宣传进乡村"主题系列活动，将生态课堂搬进古村田间。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 114,
    region: '广东省阳江市',
    title: '法典为滨海城市海洋生态保护提供法治保障',
    desc: '8月15日法典施行后，阳江各地开展了形式多样的宣传活动。海陵湾新区在闸坡镇政府门前广场开展全国生态日主题宣传活动，向企业、群众普及环保法律法规。生态环境法典构建"治污—护绿—促转型"三维协同的制度体系，将碳排放权交易、新能源电池回收、海洋生态保护等新类型案件纳入司法管辖，进一步完善公益诉讼制度，对阳江这样的滨海城市意义深远。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 115,
    region: '广东省湛江市',
    title: '珊瑚礁司法保护与法典主题普法宣传',
    desc: '8月15日法典正式施行首日，湛江举办"法典护航生态，共建美丽湛江"主题普法宣传活动，邀请专家结合湛江海洋生态治理实际，系统梳理法典立法背景、核心制度与适用场景。从去年全国首份珊瑚礁司法保护令落地，到今年8月15日法典正式施行，珊瑚礁被明确列为重点保护海洋生态系统，徐闻珊瑚礁的修复与守护正走向全链条、长效化、法治化的闭环。徐闻法院联合多部门开展珊瑚礁、红树林法典专题普法。湛江法院首次对运输、出售、收购石珊瑚碎枝行为以危害珍贵、濒危野生动物罪定罪处罚。湛江生物多样性保护宣传片译制43种语言覆盖全球130余个国家。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 116,
    region: '广东省茂名市',
    title: '电白发布红树林司法保护令',
    desc: '在法典即将实施之际，8月6日，电白区人民法院联合多部门在水东湾海洋公园发布红树林司法保护令暨生态共治倡议活动。该保护令划定十大禁止性行为及法律追责后果。法典专门强化湿地、红树林等滨海生态资源保护，为红树林管护提供坚实法律支撑。8月15日法典施行当天，化州分局牵头在中国化橘红博览馆开展法典宣贯活动，明确企业环评、排污许可刚性红线，解读"双罚制""按日计罚"等刚性追责机制。粤桂六市12家法检单位携手共建云开山环境资源司法保护基地，三年审结环境资源案件2074件，判决侵权人承担生态修复金及环境损害赔偿3.07亿元。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 117,
    region: '广东省肇庆市',
    title: '粤桂跨省联动共护贺江一江碧水',
    desc: '6月3日，肇庆市封开县司法局联合广西梧州市万秀区司法局开展粤桂省际边界《生态环境法典》普法行主题活动，以跨区域法治协作筑牢贺江流域生态安全屏障。肇庆市生态环境局封开分局立足西江、贺江治理实情，聚焦畜禽养殖、河道排污、林地管护等基层常见问题以案释法。8月15日法典施行后，肇庆市中级人民法院工作人员围绕法典立法里程碑意义、5编核心框架及涉水生态保护重点条款作专题解读。封开县开展养殖污染防治、生态环境损害赔偿等专题培训。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 118,
    region: '广东省清远市',
    title: '英德建成2.2万亩超大生态斑块',
    desc: '法典施行前夕，清远法院干警通过法治宣讲、旁听庭审、山林巡查等系列宣传活动筑牢群众生态法治防线。英德已建成23个千亩以上生态大斑块，2026年上半年顺利完成23931亩低质低效林改造任务，高标准建成约2.2万亩的超大生态斑块。阳山分局联合农业农村局对全县10余家生猪养殖场负责人开展法典宣贯，逐条梳理未批先建、暗管排污、粪污处置不规范等重点违法行为对应的罚责。法典首次明确提出"生态环境检察"，将"强化检察监督"正式写入法律。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 119,
    region: '广东省潮州市',
    title: '全国首份中华白海豚司法保护令落地',
    desc: '6月8日"世界海洋日"来临之际，潮州市饶平县人民法院发出全国首份《中华白海豚司法保护令》，立足辖区西澳岛、汛洲岛近海中华白海豚核心栖息地保护实际，以刚性司法禁令划定生态红线，以柔性倡议明确正向引导，统筹海洋生态保护与沿海渔业、滨海文旅产业协同发展。6月3日，广东省首个古树名木司法保护基地在潮州西湖公园正式挂牌成立，由湘桥区人民法院联合西湖公园管理处共建，以司法力量赋能生态保护、文脉传承。潮州正大力推进绿美潮州生态建设，打造"林城互融 花满潮州"花园城市。《潮州市海岸带保护利用条例》正征求意见。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 120,
    region: '广东省揭阳市',
    title: '法典施行前夕发布2宗涉生态环境案例',
    desc: '8月14日，法典施行前夕，揭阳法院发布2宗涉生态环境典型案例——某加工厂通过暗管排放废水，多名人员获刑罚；一男子野外煮水引发失火获刑7个月。8月15日法典施行当天，揭阳举办全国生态日主题宣传实践活动，以"\'法\'护绿水青山、\'典\'亮美好生活"为主线，向市民普及法典知识、传播绿色理念。揭西分局开展进企业宣传培训，精准梳理凉果行业高发的无证排污、超标准排放、规避监管排污等典型违法行为。揭阳正在推进《揭阳市重点流域水环境保护条例》《揭阳市扬尘污染防治条例》等地方性法规的修正工作。',
    refs: [],
    images: [],
    imgCaption: ''
  },
  {
    id: 121,
    region: '广东省云浮市',
    title: '承办2026年全国生态日广东省活动',
    desc: '8月19日，云浮承办2026年全国生态日广东省活动，成为广东首个国家生态产品价值实现机制试点市。8月15日法典施行当天，云浮两级法院延伸司法职能，走进社区、企业、林地开展专题普法。云城法院审理曾某非法贩卖穿山甲案，不仅判处有期徒刑五年四个月并处罚金8万元，还须承担生态环境损害赔偿及修复费用64万余元。郁南分局联合广东粤海粤西供水有限公司开展法典宣贯暨全国生态日主题宣传活动。云浮市生态环境局走进凤凰社区碧桂园林云小区，开展进社区主题宣传活动，将生态普法、生态美育送到居民家门口。',
    refs: [],
    images: [],
    imgCaption: ''
  }
]

// ==================== 地图城市映射 ====================
// 广东案例ID → 城市名（与 guangdong.json 的 properties.name 一致）
const caseCityMap = {
  101: '广州市', 102: '深圳市', 103: '珠海市', 104: '汕头市',
  105: '佛山市', 106: '韶关市', 107: '河源市', 108: '梅州市',
  109: '惠州市', 110: '汕尾市', 111: '东莞市', 112: '中山市',
  113: '江门市', 114: '阳江市', 115: '湛江市', 116: '茂名市',
  117: '肇庆市', 118: '清远市', 119: '潮州市', 120: '揭阳市',
  121: '云浮市'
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

// 按城市分组广东案例
const casesByCity = computed(() => {
  const map = {}
  gdCases.forEach(c => {
    const city = caseCityMap[c.id]
    if (city) {
      if (!map[city]) map[city] = []
      map[city].push(c)
    }
  })
  return map
})

// 有案例的省份名列表（中国模式传给地图组件灰显其余省份）
const caseProvinces = computed(() => Object.keys(casesByProvince.value))

// 有案例的城市名列表（广东模式传给地图组件灰显其余城市）
const caseCities = computed(() => Object.keys(casesByCity.value))

// ==================== 地图模式切换 ====================
// 'china' 中国地方实践地图 | 'guangdong' 广东地方实践地图
const mapMode = ref('china')

// 当前选中区域（中国模式=省份名，广东模式=城市名）
const selectedRegion = ref(null)

// 当前区域的案例列表
const activeRegionCases = computed(() => {
  if (!selectedRegion.value) return []
  if (mapMode.value === 'china') {
    return casesByProvince.value[selectedRegion.value] || []
  }
  return casesByCity.value[selectedRegion.value] || []
})

// 当前区域第一个案例（地图展示区显示）
const firstCase = computed(() => activeRegionCases.value[0] || null)

// 地图点击事件：持久选中区域
const onMapSelect = (region) => {
  selectedRegion.value = region
}

// 切换地图模式：清空选中、重置轮播
const switchMapMode = (mode) => {
  if (mode === mapMode.value) return
  mapMode.value = mode
  selectedRegion.value = null
  currentIndex.value = 0
  activeImageIndex.value = 0
  direction.value = 'next'
}

// 当前模式的标题/描述/标签
const mapSectionTitle = computed(() =>
  mapMode.value === 'china' ? '中国地方实践地图' : '广东地方实践地图'
)
const mapSectionDesc = computed(() =>
  mapMode.value === 'china'
    ? '点击省份查看该地区生态法治实践案例（金色省份为有案例收录地区）'
    : '点击城市查看该地市生态法治实践案例（金色城市为有案例收录地区）'
)
const displayRegionLabel = computed(() => selectedRegion.value || '')

// ==================== 轮播状态 ====================
// 当前模式的案例源（中国模式=全国12案，广东模式=广东21案）
const currentCases = computed(() => mapMode.value === 'china' ? cases : gdCases)

const currentIndex = ref(0)
const direction = ref('next') // 'next' | 'prev'
const isTransitioning = ref(false)
const activeImageIndex = ref(0)

const currentCase = computed(() => currentCases.value[currentIndex.value])
const totalCases = computed(() => currentCases.value.length)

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
          <div class="map-tabs" role="tablist" aria-label="地图切换">
            <button
              class="map-tab"
              :class="{ active: mapMode === 'china' }"
              role="tab"
              :aria-selected="mapMode === 'china'"
              @click="switchMapMode('china')"
            >中国</button>
            <button
              class="map-tab"
              :class="{ active: mapMode === 'guangdong' }"
              role="tab"
              :aria-selected="mapMode === 'guangdong'"
              @click="switchMapMode('guangdong')"
            >广东</button>
          </div>
          <h2 class="map-section-title">{{ mapSectionTitle }}</h2>
          <p class="map-section-desc">{{ mapSectionDesc }}</p>
        </div>

        <div class="map-layout">
          <!-- 左侧：地图（v-show 切换保留 DOM 便于 ECharts resize） -->
          <div class="map-area">
            <div class="map-layer" :class="{ 'is-active': mapMode === 'china' }">
              <ChinaMap
                :case-provinces="caseProvinces"
                @select="onMapSelect"
              />
            </div>
            <div class="map-layer" :class="{ 'is-active': mapMode === 'guangdong' }">
              <GuangdongMap
                :case-provinces="caseCities"
                @select="onMapSelect"
              />
            </div>
          </div>

          <!-- 右侧：案例展示区（固定定位，不随滚动移动） -->
          <div class="case-display">
            <!-- 有案例时 -->
            <template v-if="firstCase">
              <div class="display-province">{{ displayRegionLabel }}</div>
              <div class="display-count">共 {{ activeRegionCases.length }} 个案例</div>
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
                  <div v-if="activeRegionCases.length > 1" class="case-more">
                    下方轮播查看全部 {{ activeRegionCases.length }} 个案例
                  </div>
                </article>
              </transition>
            </template>

            <!-- 无案例时 -->
            <div v-else class="display-empty">
              <div v-if="displayRegionLabel" class="empty-text">
                <span class="empty-province">{{ displayRegionLabel }}</span>
                <p>该地区暂无案例收录</p>
              </div>
              <div v-else class="empty-default">
                <div class="empty-icon">
                  <svg viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="2"/><path d="M24 16 L 24 24 L 30 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                </div>
                <p>点击地图{{ mapMode === 'china' ? '省份' : '城市' }}</p>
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
            v-for="(c, idx) in currentCases"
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

// 切换 tab：segmented 风格
.map-tabs {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  background: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: 999px;
  box-shadow: $shadow-sm;
  margin-bottom: $spacing-md;
}
.map-tab {
  appearance: none;
  border: none;
  background: transparent;
  color: $color-text-light;
  font-size: $font-size-sm;
  font-family: $font-sans;
  letter-spacing: 2px;
  padding: 6px 22px;
  border-radius: 999px;
  cursor: pointer;
  transition: all $transition-base;
  &:hover {
    color: $color-primary;
  }
  &.active {
    background: linear-gradient(135deg, $color-primary, $color-primary-dark);
    color: #fff;
    box-shadow: 0 2px 8px rgba(45, 90, 61, 0.25);
  }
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

// 双地图叠加（v-show 切换会触发 ECharts 隐藏后 resize 异常，改用 opacity 叠加）
.map-layer {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s ease;
  &.is-active {
    opacity: 1;
    pointer-events: auto;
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
