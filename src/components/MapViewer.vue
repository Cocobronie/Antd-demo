<template>
    <a-collapse accordion v-model:activeKey="activeKey">
        <a-collapse-panel key="crowd" :showArrow="false">
            <!-- header 插槽里放我们自定义的标题和图标 -->
            <template #header>
                <SmartCollapseHeader title="微网格人流" :isActive="activeKey === 'crowd'" :visible="crowdVisible"
                    @click="activeKey = activeKey === 'crowd' ? '' : 'crowd'" @toggleVisible="crowdVisible = !crowdVisible"
                    @close="activeKey = ''" />
            </template>

            <!-- 真实内容 -->
            <div v-show="crowdVisible" style="color:#999">微网格人流查询组件占位</div>
        </a-collapse-panel>

        <!-- 可以继续放别的 a-collapse-panel -->
    </a-collapse>

    <LegendIndex />
</template>
  
<script setup>
import { ref, getCurrentInstance, onMounted } from 'vue'
import SmartCollapseHeader from '@/components/SmartCollapseHeader.vue'
import LegendIndex from '@/components/Legend/index.vue'
const { $bus } = getCurrentInstance().appContext.config.globalProperties

onMounted(() => {
    $bus.emit('addLegend', {
        type: 'grid',
        stops: [0, 30, 70, 100],
        colors: ['#52c41a', '#faad14', '#ff4d4f']
    })
})

// 准备分段值与颜色的 Map
const riskColorMap = new Map([
    ['低风险', '#52c41a'],
    ['中风险', '#faad14'],
    ['高风险', '#ff4d4f']
])

const activeKey = ref('')
const crowdVisible = ref(true)
</script>