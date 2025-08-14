<template>
    <a-card size="small" :title="title" class="legend-card">
        <div class="legend-list">
            <div v-for="[value, color] in colorMap.entries()" :key="value" class="legend-item">
                <span class="legend-color" :style="{ backgroundColor: color }"></span>
                <span class="legend-text">{{ value }}</span>
            </div>
        </div>
    </a-card>
</template>
  
<script setup>
// 组件接收的 props 定义
defineProps({
    /* 1. 标题 */
    title: {
        type: String,
        default: '图例'
    },
    /* 2. 分段值与颜色的 Map */
    colorMap: {
        type: Map,
        required: true
    }
})
</script>
  
<style scoped>
.legend-card {
    width: 200px;
}

.legend-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.legend-item {
    display: flex;
    align-items: center;
    font-size: 14px;
}

.legend-color {
    width: 16px;
    height: 16px;
    border-radius: 2px;
    margin-right: 8px;
    flex-shrink: 0;
}

.legend-text {
    color: #262626;
}
</style>