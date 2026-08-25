<script setup>
// ============================================================
// GuangdongMap.vue —— 广东省地图（ECharts）
// 数据源：本地 guangdong.json（广东省 22 个市级单元）
// 功能：城市悬停高亮、无案例城市灰显、响应式
// ============================================================
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import * as echarts from 'echarts/core'
import { MapChart } from 'echarts/charts'
import { GeoComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { assetUrl } from '@/utils/assets'

echarts.use([MapChart, GeoComponent, TooltipComponent, CanvasRenderer])

const props = defineProps({
  // 有案例的城市名数组，如 ['广州市', '深圳市']
  caseProvinces: { type: Array, default: () => [] },
  // 主题色
  themeColor: { type: String, default: '#2d5a3d' }
})

const emit = defineEmits(['hover', 'select'])

const chartEl = ref(null)
let chart = null
let chartReady = false
const GEO_URL = assetUrl('images/guangdong.json')

const renderMap = () => {
  if (!chart) return
  const hasCaseCities = props.caseProvinces

  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255,255,255,0.96)',
      borderColor: '#e5e0d4',
      borderWidth: 1,
      padding: [8, 12],
      textStyle: { color: '#1a1a1a', fontSize: 13 },
      formatter: (p) => {
        const has = hasCaseCities.includes(p.name)
        return `<b>${p.name}</b><br/>${has ? '点击或悬停查看实践案例' : '该地区暂无案例收录'}`
      }
    },
    geo: false,
    series: [{
      type: 'map',
      map: 'guangdong',
      roam: false,
      // 地图四边均等留白，精确居中，无裁剪
      top: '4%',
      bottom: '4%',
      left: '4%',
      right: '4%',
      // 选中城市高亮，其他变暗（blur 配置）
      emphasis: {
        disabled: false,
        label: { show: true, color: '#1a1a1a', fontSize: 12, fontWeight: 600 },
        itemStyle: {
          areaColor: '#5a9b6e',
          borderColor: '#fff',
          borderWidth: 1.5,
          shadowBlur: 10,
          shadowColor: 'rgba(45,90,61,0.4)'
        }
      },
      blur: {
        itemStyle: {
          areaColor: '#e8e3d6',
          borderColor: '#d4cdbb',
          borderWidth: 0.6
        },
        label: { show: false }
      },
      select: { disabled: true },
      label: { show: false },
      // 默认样式（无 data 的城市）
      itemStyle: {
        areaColor: '#e0d9c8',
        borderColor: '#c4bca8',
        borderWidth: 0.6
      }
    }]
  }

  // 通过 data 项的 itemStyle 单独设置有案例城市的颜色
  option.series[0].data = hasCaseCities.map(name => ({
    name,
    value: 1,
    itemStyle: {
      areaColor: '#c9a961',
      borderColor: '#a8893f',
      borderWidth: 0.8
    }
  }))

  chart.setOption(option, true)
}

const waitForContainer = async () => {
  // 等待容器获得实际尺寸，避免 ECharts 初始化报错
  for (let i = 0; i < 20; i++) {
    await new Promise(resolve => requestAnimationFrame(resolve))
    if (chartEl.value) {
      const rect = chartEl.value.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) return true
    }
  }
  return !!chartEl.value
}

const initMap = async () => {
  await nextTick()
  const ready = await waitForContainer()
  if (!ready) return

  chart = echarts.init(chartEl.value)

  try {
    const res = await fetch(GEO_URL)
    if (!res.ok) throw new Error('GeoJSON load failed')
    const geoJson = await res.json()
    echarts.registerMap('guangdong', geoJson)
    renderMap()
    chartReady = true
  } catch (e) {
    console.error('地图加载失败:', e)
    return
  }

  // 悬停事件
  chart.on('mouseover', { seriesType: 'map' }, (params) => {
    if (params.name) emit('hover', params.name)
  })

  // 点击事件
  chart.on('click', { seriesType: 'map' }, (params) => {
    if (params.name) emit('select', params.name)
  })
}

const handleResize = () => chart && chart.resize()

watch(() => props.caseProvinces, () => {
  if (chartReady) {
    renderMap()
    // 切换城市高亮集后画布尺寸可能未同步，下一帧 resize
    nextTick(() => chart && chart.resize())
  }
}, { deep: true })

onMounted(async () => {
  await initMap()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chart && chart.dispose()
  chart = null
})
</script>

<template>
  <div class="guangdong-map-wrap">
    <div ref="chartEl" class="map-canvas"></div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.guangdong-map-wrap {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.map-canvas {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
