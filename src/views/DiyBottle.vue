<script setup>
// ============================================================
// DiyBottle.vue —— DIY生态瓶交互工具页（重构版）
// 三大类别：纯水生 / 水陆两栖 / 无水陆生
// 五分类材料：瓶身 / 底材 / 水生植物 / 陆生植物 / 装饰
// ============================================================
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { assetUrl } from '@/utils/assets'

const router = useRouter()

// ---------- 图片处理工具：去除白底 ----------
const processedImages = ref({}) // 缓存处理后的图片 URL
const IMAGE_PROCESS_VERSION = 'v7' // 处理算法版本号，修改可强制重新处理

/**
 * 简单阈值处理（适合小图标，快速）
 */
const removeWhiteBgSimple = (imageUrl, threshold = 240) => {
  const cacheKey = `${IMAGE_PROCESS_VERSION}-simple:${imageUrl}`
  return new Promise((resolve) => {
    if (processedImages.value[cacheKey]) {
      resolve(processedImages.value[cacheKey])
      return
    }
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2]
        const brightness = (r + g + b) / 3
        if (brightness >= threshold && r > threshold * 0.95 && g > threshold * 0.95 && b > threshold * 0.95) {
          data[i + 3] = 0
        }
      }
      ctx.putImageData(imageData, 0, 0)
      const processedUrl = canvas.toDataURL('image/png')
      processedImages.value = { ...processedImages.value, [cacheKey]: processedUrl }
      resolve(processedUrl)
    }
    img.onerror = () => resolve(imageUrl)
    img.src = imageUrl
  })
}

/**
 * DFS 边缘连通性检测（适合大图，保护内部白色）
 */
const removeWhiteBgDFS = (imageUrl, threshold = 245) => {
  const cacheKey = `${IMAGE_PROCESS_VERSION}-dfs:${imageUrl}`
  return new Promise((resolve) => {
    if (processedImages.value[cacheKey]) {
      resolve(processedImages.value[cacheKey])
      return
    }
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data
      const w = canvas.width
      const h = canvas.height
      const totalPixels = w * h
      
      // 标记白色像素
      const isWhite = new Uint8Array(w * h)
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = (y * w + x) * 4
          const r = data[idx], g = data[idx + 1], b = data[idx + 2]
          const brightness = (r + g + b) / 3
          if (brightness >= threshold && r > threshold * 0.95 && g > threshold * 0.95 && b > threshold * 0.95) {
            isWhite[y * w + x] = 1
          }
        }
      }
      
      // DFS 从边缘开始
      const isEdgeConnected = new Uint8Array(w * h)
      const stack = []
      
      // 初始化边缘像素
      for (let x = 0; x < w; x++) {
        if (isWhite[x]) stack.push([x, 0])
        if (isWhite[(h - 1) * w + x]) stack.push([x, h - 1])
      }
      for (let y = 0; y < h; y++) {
        if (isWhite[y * w]) stack.push([0, y])
        if (isWhite[y * w + w - 1]) stack.push([w - 1, y])
      }
      
      // DFS 遍历
      const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]]
      while (stack.length > 0) {
        const [x, y] = stack.pop()
        const idx = y * w + x
        if (isEdgeConnected[idx] || !isWhite[idx]) continue
        
        isEdgeConnected[idx] = 1
        
        for (const [dx, dy] of directions) {
          const nx = x + dx
          const ny = y + dy
          if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
            const nIdx = ny * w + nx
            if (isWhite[nIdx] && !isEdgeConnected[nIdx]) {
              stack.push([nx, ny])
            }
          }
        }
      }
      
      // 将边缘连通的白色像素设为透明
      for (let i = 0; i < totalPixels; i++) {
        if (isEdgeConnected[i]) {
          data[i * 4 + 3] = 0
        }
      }
      
      ctx.putImageData(imageData, 0, 0)
      const processedUrl = canvas.toDataURL('image/png')
      processedImages.value = { ...processedImages.value, [cacheKey]: processedUrl }
      resolve(processedUrl)
    }
    img.onerror = () => resolve(imageUrl)
    img.src = imageUrl
  })
}

// 获取处理后的图片 URL（响应式）
const getProcessedImage = (imageUrl) => {
  if (!imageUrl) return null
  // 优先查找 DFS 处理的图片（生态类别）
  const dfsKey = `${IMAGE_PROCESS_VERSION}-dfs:${imageUrl}`
  const simpleKey = `${IMAGE_PROCESS_VERSION}-simple:${imageUrl}`
  return processedImages.value[dfsKey] || processedImages.value[simpleKey] || null
}

// 处理材料数据中的图片
const processMaterialsImages = async () => {
  // 生态类别图片使用 DFS（保护内部白色元素）
  for (const eco of ecoCategories) {
    if (eco.image) {
      await removeWhiteBgDFS(eco.image)
    }
  }
  // 固定瓶身图片使用 DFS（保护瓶内白色元素）
  if (DEFAULT_BOTTLE.image) {
    await removeWhiteBgDFS(DEFAULT_BOTTLE.image)
  }
  // 底料层效果图使用 DFS（保护内部白色，如玻璃罐内部）
  const substrateCat = materialCategories.find(c => c.id === 'substrate')
  if (substrateCat) {
    for (const item of substrateCat.items) {
      if (item.layerImage) {
        await removeWhiteBgDFS(item.layerImage)
      }
    }
  }
  // 其他材料图片（含底料选择列表图）使用简单算法（速度快）
  for (const cat of materialCategories) {
    for (const item of cat.items) {
      if (item.image) {
        await removeWhiteBgSimple(item.image)
      }
    }
  }
}

// ---------- 三大生态瓶类别（顶层标签） ----------
const ecoCategories = [
  {
    id: 'aquatic',
    name: '纯水生',
    subtitle: '水下世界 · 静谧幽深',
    desc: '完全水生环境，营造水下森林景观',
    image: '/images/diy/01-纯水生生态瓶.png',
    layers: [
      { label: '底层：火山石', note: '80-100g 透水层', color: '#5a4a3a' },
      { label: '中层：河沙', note: '120g 石英水洗河沙', color: '#d4b87a' },
      { label: '上层：水草泥', note: '50g 营养水草泥', color: '#3a5a3a' }
    ],
    recommendedBottle: 'bottle-wide',
    allowedSubstrates: ['volcanic-rock', 'ceramic-granule', 'river-sand', 'water-moss', 'aquatic-mud', 'planting-soil', 'pebble', 'stone', 'driftwood'],
    allowedAquatic: ['蜈蚣草', '绿菊', '莫斯水草', '牛毛草', '水榕', '宽叶水草', '椭圆叶水草', '放射羽毛叶水草', '放射散叶水草', '球顶水草', '分叉叶水草', '宽羽叶水草', '细叶丛水草'],
    allowedTerrestrial: [],
    allowedDecorations: ['mini-ornament']
  },
  {
    id: 'amphibious',
    name: '水陆两栖',
    subtitle: '水陆共生 · 生机盎然',
    desc: '一半水域一半陆地，微缩生态景观',
    image: '/images/diy/02-水陆两栖生态瓶.png',
    layers: [
      { label: '底层：大陶粒', note: '120g 储水层，一侧垫高呈斜坡', color: '#8a7a6a' },
      { label: '隔离层：水苔', note: '隔开陶粒与种植土', color: '#6a8a5a' },
      { label: '种植层：营养土', note: '90g 微景观营养土（陆地侧）', color: '#7a5a3a' }
    ],
    recommendedBottle: 'bottle-wide',
    allowedSubstrates: ['volcanic-rock', 'ceramic-granule', 'river-sand', 'water-moss', 'aquatic-mud', 'planting-soil', 'pebble', 'stone', 'driftwood'],
    allowedAquatic: ['蜈蚣草', '绿菊', '莫斯水草', '牛毛草', '水榕', '宽叶水草', '椭圆叶水草', '放射羽毛叶水草', '放射散叶水草', '球顶水草', '分叉叶水草', '宽羽叶水草', '细叶丛水草'],
    allowedTerrestrial: ['陆生植物', '网纹草', '迷你罗汉松', '白发藓', '狼尾蕨', '大灰藓', '迷你九里香'],
    allowedDecorations: ['mini-ornament']
  },
  {
    id: 'terrestrial',
    name: '无水陆生',
    subtitle: '密闭微景 · 自循环生态',
    desc: '密闭环境，自循环微景观生态',
    image: '/images/diy/03-无水陆生生态瓶.png',
    layers: [
      { label: '底层：陶粒/火山石', note: '100g 排水缓冲层', color: '#8a7a6a' },
      { label: '隔离层：干水苔', note: '隔开石子与土壤', color: '#6a8a5a' },
      { label: '种植层：营养土', note: '100g 透气微景观营养土', color: '#7a5a3a' }
    ],
    recommendedBottle: 'bottle-sealed',
    allowedSubstrates: ['volcanic-rock', 'ceramic-granule', 'river-sand', 'water-moss', 'aquatic-mud', 'planting-soil', 'pebble', 'stone', 'driftwood'],
    allowedAquatic: [],
    allowedTerrestrial: ['陆生植物', '网纹草', '迷你罗汉松', '白发藓', '狼尾蕨', '大灰藓', '迷你九里香'],
    allowedDecorations: ['mini-ornament']
  }
]

const activeEcoId = ref('aquatic')
const activeEco = computed(() => ecoCategories.find(c => c.id === activeEcoId.value))

// ---------- 固定瓶身：广口大玻璃罐 ----------
const DEFAULT_BOTTLE = {
  id: 'bottle-wide',
  name: '广口大玻璃罐',
  image: '/images/diy/04b-广口大玻璃罐.png'
}

// ---------- 四分类材料库（瓶身已固定，移除瓶身选择） ----------
const materialCategories = [
  {
    id: 'substrate',
    name: '底料',
    icon: `<svg viewBox="0 0 40 40" width="28" height="28"><path d="M4 28 L 36 28 L 36 34 L 4 34 Z" fill="currentColor" opacity="0.6"/><circle cx="10" cy="25" r="2" fill="currentColor"/><circle cx="20" cy="24" r="2" fill="currentColor"/><circle cx="30" cy="25" r="2" fill="currentColor"/></svg>`,
    items: [
      { id: 'volcanic-rock', name: '火山石', image: '/images/diy/05-火山石.png', layerImage: '/images/diy/05-火山石-玻璃罐底层.png', availableIn: ['aquatic', 'amphibious', 'terrestrial'] },
      { id: 'ceramic-granule', name: '陶粒', image: '/images/diy/06-陶粒.png', layerImage: '/images/diy/06-陶粒-玻璃罐底层.png', availableIn: ['aquatic', 'amphibious', 'terrestrial'] },
      { id: 'river-sand', name: '河沙', image: '/images/diy/07-河沙.png', layerImage: '/images/diy/07-河沙-玻璃罐底层.png', availableIn: ['aquatic', 'amphibious', 'terrestrial'] },
      { id: 'water-moss', name: '水苔', image: '/images/diy/08-水苔.png', layerImage: '/images/diy/08-水苔-玻璃罐底层.png', availableIn: ['aquatic', 'amphibious', 'terrestrial'] },
      { id: 'aquatic-mud', name: '水草泥', image: '/images/diy/09-水草泥.png', layerImage: '/images/diy/09-水草泥-玻璃罐底层.png', availableIn: ['aquatic', 'amphibious', 'terrestrial'] },
      { id: 'planting-soil', name: '种植土', image: '/images/diy/10-种植土.png', layerImage: '/images/diy/10-种植土-玻璃罐底层.png', availableIn: ['aquatic', 'amphibious', 'terrestrial'] },
      { id: 'pebble', name: '鹅卵石', image: '/images/diy/13-鹅卵石.png', layerImage: '/images/diy/13-鹅卵石-玻璃罐底层.png', availableIn: ['aquatic', 'amphibious', 'terrestrial'] },
      { id: 'stone', name: '天然石块', image: '/images/diy/14-天然石块.png', layerImage: '/images/diy/14-天然石块-玻璃罐底层.png', availableIn: ['aquatic', 'amphibious', 'terrestrial'] },
      { id: 'driftwood', name: '天然沉木', image: '/images/diy/15-天然沉木.png', layerImage: '/images/diy/15-天然沉木-玻璃罐底层.png', availableIn: ['aquatic', 'amphibious', 'terrestrial'] }
    ]
  },
  {
    id: 'aquatic-plant',
    name: '水生植物',
    icon: `<svg viewBox="0 0 40 40" width="28" height="28"><path d="M20 38 C 15 25, 22 15, 18 5 C 22 10, 25 18, 20 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M20 38 C 25 25, 18 15, 22 5 C 18 10, 15 18, 20 28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    items: [
      { id: '蜈蚣草', name: '蜈蚣草', image: '/images/diy/19-蜈蚣草.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '绿菊', name: '绿菊', image: '/images/diy/20-绿菊.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '莫斯水草', name: '莫斯水草', image: '/images/diy/21-莫斯水草.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '牛毛草', name: '牛毛草', image: '/images/diy/22-牛毛草.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '水榕', name: '水榕', image: '/images/diy/26-水榕.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '宽叶水草', name: '宽叶水草', image: '/images/diy/31-宽叶水草.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '椭圆叶水草', name: '椭圆叶水草', image: '/images/diy/32-椭圆叶水草.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '放射羽毛叶水草', name: '放射羽毛叶水草', image: '/images/diy/33-放射羽毛叶水草.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '放射散叶水草', name: '放射散叶水草', image: '/images/diy/34-放射散叶水草.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '球顶水草', name: '球顶水草', image: '/images/diy/35-球顶水草.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '分叉叶水草', name: '分叉叶水草', image: '/images/diy/37-分叉叶水草.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '宽羽叶水草', name: '宽羽叶水草', image: '/images/diy/38-宽羽叶水草.png', availableIn: ['aquatic', 'amphibious'] },
      { id: '细叶丛水草', name: '细叶丛水草', image: '/images/diy/39-细叶丛水草.png', availableIn: ['aquatic', 'amphibious'] }
    ]
  },
  {
    id: 'terrestrial-plant',
    name: '陆生植物',
    icon: `<svg viewBox="0 0 40 40" width="28" height="28"><path d="M20 38 L 20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M20 28 C 12 24, 8 18, 10 10 C 14 14, 18 20, 20 24" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 24 C 28 20, 32 14, 30 6 C 26 10, 22 16, 20 20" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
    items: [
      { id: '陆生植物', name: '陆生植物', image: '/images/diy/12-陆生植物.png', availableIn: ['amphibious', 'terrestrial'] },
      { id: '网纹草', name: '网纹草', image: '/images/diy/23-网纹草.png', availableIn: ['amphibious', 'terrestrial'] },
      { id: '迷你罗汉松', name: '迷你罗汉松', image: '/images/diy/24-迷你罗汉松.png', availableIn: ['amphibious', 'terrestrial'] },
      { id: '白发藓', name: '白发藓', image: '/images/diy/25-白发藓.png', availableIn: ['amphibious', 'terrestrial'] },
      { id: '狼尾蕨', name: '狼尾蕨', image: '/images/diy/27-狼尾蕨.png', availableIn: ['amphibious', 'terrestrial'] },
      { id: '大灰藓', name: '大灰藓', image: '/images/diy/28-大灰藓.png', availableIn: ['amphibious', 'terrestrial'] },
      { id: '迷你九里香', name: '迷你九里香', image: '/images/diy/29-迷你九里香.png', availableIn: ['amphibious', 'terrestrial'] }
    ]
  },
  {
    id: 'decoration',
    name: '装饰',
    icon: `<svg viewBox="0 0 40 40" width="28" height="28"><path d="M8 30 C 8 18, 15 8, 20 8 C 25 8, 32 18, 32 30 C 28 32, 12 32, 8 30 Z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
    items: [
      { id: 'mini-ornament', name: '微型摆件', image: '/images/diy/30-微型摆件.png', availableIn: ['aquatic', 'amphibious', 'terrestrial'] }
    ]
  }
]

// ★ 部署到子路径时，拼接 base 前缀（getProcessedImage 会用此路径加载图片到 canvas）
ecoCategories.forEach(c => { c.image = assetUrl(c.image) })
DEFAULT_BOTTLE.image = assetUrl(DEFAULT_BOTTLE.image)
materialCategories.forEach(cat => {
  cat.items.forEach(item => {
    item.image = assetUrl(item.image)
    if (item.layerImage) item.layerImage = assetUrl(item.layerImage)
  })
})

// ---------- 初始化：处理图片白底 ----------
// （onMounted 在下方统一管理）

// ---------- 交互状态 ----------
const activeCategory = ref(0)
const bottleItems = ref([])
let instanceCounter = 0

// 选中状态
const selectedItemId = ref(null)

// 底料单选状态（只能选一种底料，覆盖玻璃罐底部）
const selectedSubstrate = ref(null)

// 拖拽状态
const dragState = ref({ dragging: false, instanceId: null, startX: 0, startY: 0, origX: 0, origY: 0 })

// 缩放状态
const resizeState = ref({ resizing: false, instanceId: null, startX: 0, startY: 0, origScale: 1 })

// 状态持久化
const STORAGE_KEY = 'diy-bottle-state'

// 当前可用的材料分类（根据生态类别筛选）
const availableCategories = computed(() => {
  const eco = activeEco.value
  return materialCategories.map(cat => {
    const filteredItems = cat.items.filter(item => {
      if (!item.availableIn) return true
      return item.availableIn.includes(activeEcoId.value)
    })
    return { ...cat, items: filteredItems }
  })
})

// 当前分类下的材料
const currentItems = computed(() => availableCategories.value[activeCategory.value]?.items || [])

// 固定瓶身（广口大玻璃罐）
const selectedBottle = DEFAULT_BOTTLE
let isInitialLoad = true

watch(activeEcoId, () => {
  // 切换生态类别时清空画布和底料（初始加载除外）
  if (!isInitialLoad) {
    bottleItems.value = []
    selectedItemId.value = null
    selectedSubstrate.value = null
    saveBottleState()
  }
})

// 当前生态类别推荐的底材分层
const layerDiagram = computed(() => activeEco.value.layers)

// ---------- 交互方法 ----------
const addMaterial = (item) => {
  const catId = availableCategories.value[activeCategory.value].id

  // 底料单选：选择底料后覆盖玻璃罐底部，不加入画布拖拽
  if (catId === 'substrate') {
    // 再次点击同一底料则取消选择
    if (selectedSubstrate.value?.id === item.id) {
      selectedSubstrate.value = null
    } else {
      selectedSubstrate.value = item
    }
    saveBottleState()
    return
  }

  // 其他材料加入画布
  instanceCounter++
  let yPercent = 50
  if (catId === 'aquatic-plant') yPercent = 50
  else if (catId === 'terrestrial-plant') yPercent = 35
  else if (catId === 'decoration') yPercent = 65

  const newItem = {
    instanceId: `item-${instanceCounter}`,
    id: item.id,
    name: item.name,
    svg: item.svg,
    image: item.image || null,
    x: 25 + Math.random() * 50,
    y: yPercent + (Math.random() - 0.5) * 20,
    z: bottleItems.value.length + 1,
    scale: 1,
    catId
  }
  bottleItems.value.push(newItem)
  selectedItemId.value = newItem.instanceId
  saveBottleState()
}

const selectItem = (instanceId) => {
  selectedItemId.value = instanceId
  const item = bottleItems.value.find(i => i.instanceId === instanceId)
  if (item) {
    const maxZ = Math.max(...bottleItems.value.map(i => i.z), 0)
    item.z = maxZ + 1
  }
}

const deselectAll = () => {
  selectedItemId.value = null
}

const deleteItem = (instanceId) => {
  bottleItems.value = bottleItems.value.filter(i => i.instanceId !== instanceId)
  if (selectedItemId.value === instanceId) selectedItemId.value = null
  saveBottleState()
}

const clearBottle = () => {
  bottleItems.value = []
  selectedItemId.value = null
  selectedSubstrate.value = null
  saveBottleState()
}

const hasItems = computed(() => bottleItems.value.length > 0)

const isItemAvailable = (item) => {
  if (!item.availableIn || item.availableIn.length === 0) return true
  return item.availableIn.includes(activeEcoId.value)
}

// ---------- 拖拽 & 缩放 ----------
const getCanvasRect = () => {
  const canvas = document.querySelector('.bottle-canvas')
  return canvas ? canvas.getBoundingClientRect() : null
}

const startDrag = (instanceId, clientX, clientY) => {
  const item = bottleItems.value.find(i => i.instanceId === instanceId)
  if (!item) return
  selectItem(instanceId)
  dragState.value = { dragging: true, instanceId, startX: clientX, startY: clientY, origX: item.x, origY: item.y }
}

const startResize = (instanceId, clientX, clientY) => {
  const item = bottleItems.value.find(i => i.instanceId === instanceId)
  if (!item) return
  resizeState.value = { resizing: true, instanceId, startX: clientX, startY: clientY, origScale: item.scale || 1 }
}

const onPointerMove = (clientX, clientY) => {
  if (dragState.value.dragging) {
    const rect = getCanvasRect()
    if (!rect) return
    const dx = ((clientX - dragState.value.startX) / rect.width) * 100
    const dy = ((clientY - dragState.value.startY) / rect.height) * 100
    const item = bottleItems.value.find(i => i.instanceId === dragState.value.instanceId)
    if (item) {
      item.x = Math.max(0, Math.min(100, dragState.value.origX + dx))
      item.y = Math.max(0, Math.min(100, dragState.value.origY + dy))
    }
  }
  if (resizeState.value.resizing) {
    const dx = clientX - resizeState.value.startX
    const dy = clientY - resizeState.value.startY
    const delta = (dx + dy) / 200
    const item = bottleItems.value.find(i => i.instanceId === resizeState.value.instanceId)
    if (item) {
      item.scale = Math.max(0.3, Math.min(3, resizeState.value.origScale + delta))
    }
  }
}

const onPointerUp = () => {
  if (dragState.value.dragging || resizeState.value.resizing) {
    saveBottleState()
  }
  dragState.value.dragging = false
  resizeState.value.resizing = false
}

// ---------- 状态持久化 ----------
const saveBottleState = () => {
  try {
    const state = {
      ecoId: activeEcoId.value,
      substrateId: selectedSubstrate.value?.id || null,
      items: bottleItems.value.map(i => ({
        instanceId: i.instanceId, id: i.id, name: i.name,
        svg: i.svg, image: i.image,
        x: i.x, y: i.y, z: i.z, scale: i.scale, catId: i.catId
      }))
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (e) { /* ignore */ }
}

const loadBottleState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return false
    const state = JSON.parse(saved)
    if (state.ecoId && ecoCategories.find(e => e.id === state.ecoId)) {
      activeEcoId.value = state.ecoId
    }
    // 恢复底料选择
    if (state.substrateId) {
      const substrateCat = materialCategories.find(c => c.id === 'substrate')
      if (substrateCat) {
        const sub = substrateCat.items.find(s => s.id === state.substrateId)
        if (sub) selectedSubstrate.value = sub
      }
    }
    if (state.items && Array.isArray(state.items) && state.items.length > 0) {
      bottleItems.value = state.items
      const maxCounter = Math.max(0, ...state.items.map(i => {
        const m = i.instanceId?.match(/item-(\d+)/)
        return m ? parseInt(m[1]) : 0
      }))
      instanceCounter = maxCounter
    }
    return true
  } catch (e) { return false }
}

// ---------- 生命周期 ----------
const onMove = (e) => onPointerMove(e.clientX, e.clientY)
const onTouchMove = (e) => { if (e.touches.length > 0) onPointerMove(e.touches[0].clientX, e.touches[0].clientY) }

onMounted(() => {
  processMaterialsImages()
  loadBottleState()
  isInitialLoad = false
  window.addEventListener('mousemove', onMove)
  window.addEventListener('mouseup', onPointerUp)
  window.addEventListener('touchmove', onTouchMove, { passive: true })
  window.addEventListener('touchend', onPointerUp)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('mouseup', onPointerUp)
  window.removeEventListener('touchmove', onTouchMove)
  window.removeEventListener('touchend', onPointerUp)
})

// 返回首页
const goHome = () => router.push('/')
</script>

<template>
  <div class="diy-page">
    <!-- ========== Banner ========== -->
    <section class="page-banner">
      <div class="banner-content container">
        <nav class="breadcrumb">
          <router-link to="/">首页</router-link>
          <span class="separator">›</span>
          <span class="current">DIY生态瓶</span>
        </nav>
        <h1 class="banner-title">DIY生态瓶</h1>
        <div class="banner-divider"></div>
        <p class="banner-subtitle">选择材料 · 组合专属生态瓶 · 体验微观生态循环</p>
      </div>
    </section>

    <div class="main-layout container">
      <!-- ========== 左侧：材料库 ========== -->
      <aside class="material-panel">
        <!-- 三大生态类别标签 -->
        <div class="eco-tabs">
          <button
            v-for="eco in ecoCategories"
            :key="eco.id"
            class="eco-tab"
            :class="{ active: activeEcoId === eco.id }"
            @click="activeEcoId = eco.id"
          >
            <!-- 生态瓶预览图 -->
            <div class="eco-preview">
              <img v-if="getProcessedImage(eco.image)" :src="getProcessedImage(eco.image)" :alt="eco.name" class="eco-img" />
            </div>
            <span class="eco-name">{{ eco.name }}</span>
            <span class="eco-sub">{{ eco.subtitle }}</span>
          </button>
        </div>

        <div class="eco-desc">
          <span>{{ activeEco.desc }}</span>
        </div>

        <!-- 五分类材料切换 -->
        <div class="category-tabs">
          <button
            v-for="(cat, idx) in availableCategories"
            :key="cat.id"
            class="category-tab"
            :class="{ active: activeCategory === idx, disabled: cat.items.length === 0 }"
            :disabled="cat.items.length === 0"
            @click="activeCategory = idx"
          >
            <span class="cat-icon" v-html="cat.icon"></span>
            <span class="cat-name">{{ cat.name }}</span>
            <span v-if="cat.items.length === 0" class="cat-empty">暂无</span>
          </button>
        </div>

        <!-- 分隔线 -->
        <div class="section-divider">
          <div class="divider-line"></div>
          <div class="divider-diamond"></div>
          <div class="divider-line"></div>
        </div>

        <!-- 当前分类的材料列表 -->
        <div class="material-list">
          <div
            v-for="item in currentItems"
            :key="item.id"
            class="material-chip"
            :class="{ 'is-selected': availableCategories[activeCategory]?.id === 'substrate' && selectedSubstrate?.id === item.id, 'is-disabled': !isItemAvailable(item) }"
            :title="isItemAvailable(item) ? (availableCategories[activeCategory]?.id === 'substrate' ? '点击选择为底料（单选，可再次点击取消）' : '') : '该材料不属于当前生态类别'"
            @click="isItemAvailable(item) && addMaterial(item)"
          >
            <div class="chip-svg">
              <!-- 支持 PNG 图片或 SVG -->
              <img v-if="getProcessedImage(item.image)" :src="getProcessedImage(item.image)" :alt="item.name" class="chip-image" />
              <span v-else-if="item.image" :style="{ backgroundImage: `url(${item.image})` }" class="chip-image-fallback"></span>
              <span v-else v-html="item.svg"></span>
            </div>
            <span class="chip-name">{{ item.name }}</span>
            <span v-if="availableCategories[activeCategory]?.id === 'substrate' && selectedSubstrate?.id === item.id" class="chip-check">✓</span>
          </div>
          <div v-if="currentItems.length === 0" class="chip-empty">该类别暂无可用材料</div>
        </div>

        <div class="panel-tip">
          <svg viewBox="0 0 24 24" width="14" height="14"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16" r="1" fill="currentColor"/></svg>
          <span v-if="availableCategories[activeCategory]?.id === 'substrate'">点击选择底料（单选，覆盖玻璃罐底部）</span>
          <span v-else>点击材料加入生态瓶，可拖拽移动和缩放</span>
        </div>
      </aside>

      <!-- ========== 右侧：画布 + 分层图 ========== -->
      <div class="bottle-area">
        <div class="area-header">
          <h3 class="area-title">我的生态瓶</h3>
          <div class="area-actions">
            <span class="item-count" v-if="hasItems">已添加 {{ bottleItems.length }} 个材料</span>
            <button class="btn-clear" v-if="hasItems" @click="clearBottle">清空</button>
          </div>
        </div>

        <div class="canvas-wrap">
          <!-- 生态瓶画布 -->
          <div class="bottle-canvas" @click="deselectAll">
            <!-- 瓶身轮廓（固定广口大玻璃罐，选择底料后隐藏由底料层替代） -->
            <div class="bottle-shape" :class="{ 'is-hidden': selectedSubstrate }">
              <img v-if="getProcessedImage(selectedBottle.image)" :src="getProcessedImage(selectedBottle.image)" :alt="selectedBottle.name" class="bottle-image" />
            </div>

            <!-- 底料层（含玻璃罐+底料合成效果，替代瓶身显示，平滑过渡） -->
            <transition name="substrate-fade">
              <div
                v-if="selectedSubstrate && selectedSubstrate.layerImage"
                :key="selectedSubstrate.id"
                class="substrate-layer"
              >
                <img
                  v-if="getProcessedImage(selectedSubstrate.layerImage)"
                  :src="getProcessedImage(selectedSubstrate.layerImage)"
                  :alt="selectedSubstrate.name"
                  class="substrate-image"
                />
              </div>
            </transition>

            <!-- 已添加的材料 -->
            <div
              v-for="item in bottleItems"
              :key="item.instanceId"
              class="bottle-item"
              :class="{
                'is-selected': selectedItemId === item.instanceId,
                'is-dragging': dragState.dragging && dragState.instanceId === item.instanceId
              }"
              :style="{ left: item.x + '%', top: item.y + '%', zIndex: item.z, transform: `translate(-50%, -50%) scale(${item.scale || 1})` }"
              @click.stop="selectItem(item.instanceId)"
              @mousedown="startDrag(item.instanceId, $event.clientX, $event.clientY)"
              @touchstart.prevent="startDrag(item.instanceId, $event.touches[0].clientX, $event.touches[0].clientY)"
            >
              <div class="item-svg">
                <img v-if="getProcessedImage(item.image)" :src="getProcessedImage(item.image)" :alt="item.name" class="item-image" />
                <span v-else v-html="item.svg"></span>
              </div>
              <!-- 删除按钮 -->
              <button v-if="selectedItemId === item.instanceId" class="item-delete" @click.stop="deleteItem(item.instanceId)" title="删除">×</button>
              <!-- 缩放手柄 -->
              <div
                v-if="selectedItemId === item.instanceId"
                class="resize-handle"
                @mousedown.stop="startResize(item.instanceId, $event.clientX, $event.clientY)"
                @touchstart.stop.prevent="startResize(item.instanceId, $event.touches[0].clientX, $event.touches[0].clientY)"
                title="拖拽调整大小"
              ></div>
            </div>

            <!-- 空状态 -->
            <div v-if="!hasItems && !selectedSubstrate" class="empty-tip">
              <p>从左侧选择底料与材料加入生态瓶</p>
            </div>
          </div>
        </div>

        <!-- 图例 -->
        <div class="canvas-legend">
          <div class="legend-item"><span class="legend-dot legend-add"></span>点击材料加入生态瓶</div>
          <div class="legend-item"><span class="legend-dot legend-drag"></span>拖拽移动位置</div>
          <div class="legend-item"><span class="legend-dot legend-resize"></span>选中后拖拽角标缩放</div>
          <div class="legend-item"><span class="legend-dot legend-remove"></span>选中后点击 × 删除</div>
        </div>
      </div>
    </div>

    <!-- ========== 知识区域 ========== -->
    <section class="knowledge-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">生态瓶知识</h2>
          <div class="section-subtitle">微观生态系统原理</div>
        </div>
        <div class="knowledge-cards">
          <div class="know-card">
            <div class="know-icon">
              <svg viewBox="0 0 48 48" width="36" height="36"><circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="2"/><path d="M24 8 C 18 14, 16 24, 20 34 C 24 30, 28 24, 24 8 Z" fill="currentColor" opacity="0.6"/></svg>
            </div>
            <h3>生产者</h3>
            <p>水草、藻类等植物通过光合作用产生氧气，为整个系统提供能量基础。</p>
          </div>
          <div class="know-card">
            <div class="know-icon">
              <svg viewBox="0 0 48 48" width="36" height="36"><path d="M8 24 C 8 16, 16 12, 26 14 C 34 16, 38 20, 38 24 C 38 28, 34 32, 26 34 C 16 36, 8 32, 8 24 Z" fill="currentColor" opacity="0.6"/><path d="M38 24 L 46 20 L 46 28 Z" fill="currentColor"/></svg>
            </div>
            <h3>消费者</h3>
            <p>鱼虾螺等动物以植物或有机碎屑为食，构成食物链的重要环节。</p>
          </div>
          <div class="know-card">
            <div class="know-icon">
              <svg viewBox="0 0 48 48" width="36" height="36"><path d="M10 38 C 10 28, 18 20, 28 22 C 36 24, 38 30, 36 36" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="14" cy="36" r="2" fill="currentColor"/><circle cx="24" cy="32" r="2" fill="currentColor"/><circle cx="34" cy="36" r="2" fill="currentColor"/></svg>
            </div>
            <h3>分解者</h3>
            <p>微生物分解动植物残体，将营养物质回归系统，维持物质循环。</p>
          </div>
          <div class="know-card">
            <div class="know-icon">
              <svg viewBox="0 0 48 48" width="36" height="36"><circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" stroke-width="2"/><path d="M24 8 A 16 16 0 0 1 24 40 Z" fill="currentColor" opacity="0.4"/></svg>
            </div>
            <h3>非生物环境</h3>
            <p>水、光照、温度、底砂等构成生物赖以生存的物理化学环境。</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as mixins;

.diy-page {
  width: 100%;
  padding-top: $navbar-height;
  background-color: $color-bg;
  @include mixins.mobile-only { padding-top: $navbar-height-mobile; }
}

// ========== Banner ==========
.page-banner {
  padding: $spacing-2xl 0;
  background: linear-gradient(135deg, $color-primary-dark 0%, $color-primary 50%, $color-primary-light 100%);
  color: $color-text-on-dark;
  text-align: center;
  min-height: 240px;
  display: flex; align-items: center;
  position: relative;
  overflow: hidden;
  &::before {
    content: ''; position: absolute; width: 400px; height: 400px;
    border-radius: 50%; background: radial-gradient(circle, rgba(201,169,97,0.12) 0%, transparent 70%);
    top: -200px; right: -150px;
  }
}
.banner-content { position: relative; z-index: 1; width: 100%; }
.breadcrumb {
  display: flex; justify-content: center; align-items: center; gap: $spacing-sm;
  margin-bottom: $spacing-md; font-size: $font-size-sm;
  a { color: rgba(248,246,240,0.65); &:hover { color: $color-gold; } }
  .separator { color: rgba(248,246,240,0.35); }
  .current { color: $color-gold; }
}
.banner-title {
  font-size: 48px; font-weight: 900; letter-spacing: 8px; margin-bottom: $spacing-md;
  text-shadow: 0 2px 16px rgba(0,0,0,0.3);
  @include mixins.mobile-only { font-size: 32px; letter-spacing: 4px; }
}
.banner-divider { width: 80px; height: 3px; background-color: $color-gold; margin: 0 auto $spacing-md; }
.banner-subtitle { font-size: $font-size-base; color: rgba(248,246,240,0.85); letter-spacing: 2px; }

// ========== 主体布局 ==========
.main-layout {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: $spacing-xl;
  padding-top: $spacing-2xl;
  padding-bottom: $spacing-2xl;
  align-items: flex-start;
  @include mixins.md-up { grid-template-columns: 1fr; }
}

// ---------- 左侧材料库 ----------
.material-panel {
  background-color: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  padding: $spacing-lg;
  box-shadow: $shadow-sm;
  position: sticky;
  top: calc(#{$navbar-height} + #{$spacing-lg});
  max-height: calc(100vh - #{$navbar-height} - #{$spacing-xl});
  overflow-y: auto;
  @include mixins.md-up { position: static; max-height: none; overflow: visible; }
}

// 三大生态类别
.eco-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-sm;
  margin-bottom: $spacing-sm;
}
.eco-tab {
  display: flex; flex-direction: column; align-items: center;
  gap: 2px; padding: $spacing-sm $spacing-xs;
  border: 1.5px solid $color-border;
  border-radius: $radius-md;
  background-color: $color-bg;
  cursor: pointer;
  transition: all $transition-fast;
  color: $color-text-light;

  // 生态瓶预览图
  .eco-preview {
    width: 100%;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 4px;
  }
  .eco-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .eco-name { font-size: $font-size-base; font-weight: 600; letter-spacing: 2px; }
  .eco-sub { font-size: 10px; letter-spacing: 1px; }

  &:hover {
    border-color: $color-primary; color: $color-primary;
    .eco-sub { color: $color-primary; }
  }

  &.active {
    background-color: $color-primary; border-color: $color-primary; color: $color-text-on-dark;
    box-shadow: 0 4px 12px rgba(45,90,61,0.3);
    .eco-sub { color: $color-gold; }
  }
}

.eco-desc {
  font-size: $font-size-xs; color: $color-text-light;
  text-align: center; padding: $spacing-sm;
  background-color: rgba(45,90,61,0.06);
  border-radius: $radius-sm; margin-bottom: $spacing-md;
  line-height: 1.5;
}

// 四分类材料切换（瓶身已固定）
.category-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacing-xs;
  margin-bottom: $spacing-sm;
}
.category-tab {
  display: flex; flex-direction: column; align-items: center;
  gap: 4px; padding: $spacing-sm $spacing-xs;
  border: 1px solid $color-border;
  border-radius: $radius-sm;
  background-color: $color-bg;
  cursor: pointer;
  transition: all $transition-fast;
  color: $color-text-light;

  .cat-icon {
    display: flex; width: 24px; height: 24px;
    svg { width: 100%; height: 100%; }
  }
  .cat-name { font-size: $font-size-xs; letter-spacing: 1px; }
  .cat-empty { font-size: 9px; color: $color-text-light; }

  &:hover:not(.disabled) {
    border-color: $color-primary; color: $color-primary;
    .cat-icon { color: $color-primary; }
  }

  &.active {
    background-color: $color-primary; border-color: $color-primary; color: $color-text-on-dark;
    .cat-icon { color: $color-gold; }
  }

  &.disabled { opacity: 0.4; cursor: not-allowed; }
}

// 分隔线
.section-divider {
  display: flex; align-items: center; gap: $spacing-sm;
  margin: $spacing-sm 0;
  .divider-line { flex: 1; height: 1px; background: linear-gradient(to right, transparent, $color-border, transparent); }
  .divider-diamond {
    width: 8px; height: 8px; background-color: $color-gold;
    transform: rotate(45deg); flex-shrink: 0;
    box-shadow: 0 0 8px rgba(201,169,97,0.5);
  }
}

// 材料列表 —— 3列网格自适应
.material-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-sm;
  min-height: 60px;
}
.material-chip {
  display: flex; align-items: center; gap: 8px;
  padding: 6px 10px;
  border: 1px solid $color-border;
  border-radius: $radius-sm;
  background-color: $color-bg;
  cursor: pointer;
  transition: all $transition-fast;
  position: relative;
  width: 100%;
  min-width: 0;

  &:hover:not(.is-disabled) {
    border-color: $color-gold; background-color: rgba(201,169,97,0.06);
    transform: translateY(-1px);
  }

  &.is-selected {
    border-color: $color-gold; background-color: rgba(201,169,97,0.12);
  }

  &.is-disabled { opacity: 0.45; cursor: not-allowed; }

  .chip-svg {
    width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
    color: $color-primary; flex-shrink: 0;
    :deep(svg) { width: 100%; height: 100%; }
  }

  .chip-image {
    width: 100%;
    height: 100%;
    object-fit: contain;
    // 已去除白底，无需混合模式
  }
  .chip-image-fallback {
    width: 100%;
    height: 100%;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .chip-name {
    font-size: $font-size-sm; color: $color-text-regular; letter-spacing: 1px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .chip-check {
    position: absolute; top: -4px; right: -4px;
    width: 16px; height: 16px; border-radius: 50%;
    background-color: $color-gold; color: #fff;
    font-size: 10px; display: flex; align-items: center; justify-content: center;
  }
}
.chip-empty { width: 100%; text-align: center; color: $color-text-light; font-size: $font-size-sm; padding: $spacing-md; }

.panel-tip {
  display: flex; align-items: center; gap: $spacing-xs;
  margin-top: $spacing-md; padding: $spacing-sm $spacing-md;
  background-color: rgba(45,90,61,0.06);
  border-radius: $radius-sm;
  font-size: $font-size-xs; color: $color-text-light;
  svg { color: $color-primary; flex-shrink: 0; }
}

// ---------- 右侧画布区 ----------
.bottle-area {
  background-color: $color-bg-white;
  border: 1px solid $color-border-light;
  border-radius: $radius-md;
  padding: $spacing-lg;
  box-shadow: $shadow-sm;
}
.area-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: $spacing-lg; padding-bottom: $spacing-sm;
  border-bottom: 1px solid $color-border-light;
  .area-title { font-family: $font-serif; font-size: $font-size-lg; color: $color-primary; letter-spacing: 3px; }
  .area-actions { display: flex; align-items: center; gap: $spacing-md; }
  .item-count { font-size: $font-size-sm; color: $color-text-light; }
  .btn-clear {
    display: flex; align-items: center; gap: 4px;
    padding: 4px $spacing-sm; font-size: $font-size-xs;
    border: 1px solid $color-border; border-radius: $radius-sm;
    background-color: $color-bg; color: $color-text-light;
    cursor: pointer; transition: all $transition-fast;
    &:hover { border-color: #c94a4a; color: #c94a4a; background-color: rgba(201,74,74,0.06); }
  }
}

.canvas-wrap {
  display: flex;
  justify-content: center;
}

// 画布
.bottle-canvas {
  position: relative; width: 100%; aspect-ratio: 3 / 4; max-width: 360px; margin: 0 auto;
  border-radius: $radius-md; overflow: visible;
  isolation: isolate; // 强制创建混合上下文
}

.bottle-shape {
  position: absolute; top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 108%; height: 108%; pointer-events: none;
  isolation: isolate; // 强制混合上下文
  transition: opacity 0.35s ease;
  :deep(svg) { width: 100%; height: 100%; }
  &.is-hidden { opacity: 0; }
}
.bottle-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  // 已去除白底，无需混合模式
}

// 底料层（覆盖玻璃罐底部，单选切换）
.substrate-layer {
  position: absolute; top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 108%; height: 108%; pointer-events: none;
  z-index: 1; // 在瓶身之上，拖拽材料之下
}
.substrate-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

// 底料层平滑过渡动画
.substrate-fade-enter-active,
.substrate-fade-leave-active {
  transition: opacity 0.35s ease;
}
.substrate-fade-enter-from,
.substrate-fade-leave-to {
  opacity: 0;
}
.bottle-item {
  position: absolute; width: 44px; height: 44px;
  cursor: grab;
  user-select: none;
  touch-action: none;
  transition: filter $transition-fast;

  .item-svg { width: 100%; height: 100%; :deep(svg) { width: 100%; height: 100%; } }
  .item-image {
    width: 100%;
    height: 100%;
    object-fit: contain;
    pointer-events: none;
  }

  &:hover { filter: drop-shadow(0 2px 6px rgba(45,90,61,0.3)); }

  &.is-selected {
    filter: drop-shadow(0 0 6px rgba(201,169,97,0.7));
    .item-svg { outline: 1.5px solid $color-gold; outline-offset: 2px; border-radius: 2px; }
  }

  &.is-dragging {
    cursor: grabbing;
    filter: drop-shadow(0 4px 10px rgba(45,90,61,0.5));
    opacity: 0.9;
  }
}

// 删除按钮
.item-delete {
  position: absolute; top: -8px; right: -8px;
  width: 18px; height: 18px; border-radius: 50%;
  background-color: #c94a4a; color: #fff;
  border: 1.5px solid #fff;
  font-size: 12px; line-height: 1;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; padding: 0;
  z-index: 10;
  transition: transform $transition-fast;
  &:hover { transform: scale(1.2); }
}

// 缩放手柄
.resize-handle {
  position: absolute; bottom: -4px; right: -4px;
  width: 12px; height: 12px;
  background-color: $color-gold;
  border: 1.5px solid #fff;
  border-radius: 50%;
  cursor: nwse-resize;
  z-index: 10;
  transition: transform $transition-fast;
  &:hover { transform: scale(1.3); }
}
.empty-tip {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  text-align: center; color: $color-text-light;
  p { margin-top: $spacing-sm; font-size: $font-size-sm; letter-spacing: 1px; }
}

// 图例
.canvas-legend {
  display: flex; flex-wrap: wrap; justify-content: center; gap: $spacing-lg $spacing-xl;
  margin-top: $spacing-md; padding-top: $spacing-sm;
  .legend-item { display: flex; align-items: center; gap: $spacing-xs; font-size: $font-size-xs; color: $color-text-light; }
  .legend-dot {
    width: 8px; height: 8px; border-radius: 50%;
    &.legend-add { background-color: $color-primary; }
    &.legend-drag { background-color: #4a8bbb; }
    &.legend-resize { background-color: $color-gold; }
    &.legend-remove { background-color: #c94a4a; }
  }
  @include mixins.mobile-only { flex-direction: column; gap: $spacing-xs; align-items: center; }
}

// ========== 知识区域 ==========
.knowledge-section {
  padding: $spacing-2xl 0;
  background-color: $color-bg-white;
  border-top: 1px solid $color-border-light;
  @include mixins.mobile-only { padding: $spacing-xl 0; }
}
.section-header { text-align: center; margin-bottom: $spacing-xl; }
.section-title {
  font-size: $font-size-2xl; color: $color-primary; letter-spacing: 4px;
  position: relative; display: inline-block; padding-bottom: $spacing-sm;
  &::after {
    content: ''; position: absolute; left: 50%; bottom: 0;
    transform: translateX(-50%); width: 60px; height: 3px; background-color: $color-gold;
  }
}
.section-subtitle { margin-top: $spacing-xs; font-size: $font-size-sm; color: $color-text-light; letter-spacing: 2px; }
.knowledge-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: $spacing-lg; @include mixins.md-up { grid-template-columns: repeat(2, 1fr); } @include mixins.mobile-only { grid-template-columns: 1fr; } }
.know-card {
  background-color: $color-bg; border: 1px solid $color-border-light;
  border-radius: $radius-md; padding: $spacing-lg; text-align: center;
  transition: all $transition-base;
  &:hover { transform: translateY(-4px); box-shadow: $shadow-md; border-color: $color-gold; .know-icon { color: $color-gold; } }
  .know-icon { color: $color-primary; margin-bottom: $spacing-sm; display: flex; justify-content: center; transition: color $transition-base; }
  h3 { font-size: $font-size-base; color: $color-primary; margin-bottom: $spacing-xs; letter-spacing: 2px; }
  p { font-size: $font-size-sm; color: $color-text-light; line-height: 1.7; }
}
</style>
