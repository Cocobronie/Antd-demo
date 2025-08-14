<template>
    <a-card v-if="showCard" title="图例" size="small" class="legend-wrapper">
        <a-collapse v-model:activeKey="activeKey" accordion size="small">
            <LegendPanel v-for="l in legends" :key="l.title" :type-name="l.typeName" :title="l.title" :icon="l.icon"
                content-type="segment" :content-data="l.stops" :content-colors="l.colors" />
        </a-collapse>
    </a-card>
</template>
  
<script setup>
import { ref, onMounted, onBeforeUnmount, getCurrentInstance, computed } from 'vue'
import { HomeOutlined, GatewayOutlined, ApartmentOutlined } from '@ant-design/icons-vue'
import LegendPanel from './LegendPanel.vue'

const { $bus } = getCurrentInstance().appContext.config.globalProperties

/* 注册表：把 type 映射到中文名 + 图标 */
const registry = {
    building: { typeName: '建筑', title: '建筑类型', icon: HomeOutlined },
    grid: { typeName: '栅格', title: '风险等级', icon: GatewayOutlined },
    zone: { typeName: '小区', title: '人口密度', icon: ApartmentOutlined }
}

const legends = ref([])            // 已添加的图例
const activeKey = ref('')          // 当前展开项
const showCard = computed(() => legends.value.length > 0)

/* 监听 addLegend 消息 */
const addLegend = ({ type, stops, colors }) => {
    if (!registry[type]) return
    const idx = legends.value.findIndex(l => l.type === type)
    const newLegend = { ...registry[type], type, stops, colors }
    idx === -1 ? legends.value.push(newLegend) : (legends.value[idx] = newLegend)
    activeKey.value = newLegend.title
}
onMounted(() => $bus.on('addLegend', addLegend))
onBeforeUnmount(() => $bus.off('addLegend', addLegend))
</script>
  
<style scoped>
.legend-wrapper {
    width: 180px
}

:deep(.ant-card-head) {
    padding: 0 8px;
    min-height: 32px;
    font-size: 12px
}

:deep(.ant-card-body) {
    padding: 4px 0
}
</style>