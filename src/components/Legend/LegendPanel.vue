<template>
    <a-collapse-panel :key="title">
        <template #header>
            <span style="display:flex;align-items:center;gap:4px">
                <component :is="icon" />
                {{ typeName }} · {{ title }}
            </span>
        </template>
        <LegendContent :type="contentType" :data="contentData" :colors="contentColors" />
    </a-collapse-panel>
</template>
  
<script setup>
import LegendContent from './LegendContent.vue'
defineProps({
    typeName: { type: String, required: true },
    title: { type: String, required: true },
    icon: { type: Object, required: true },
    contentType: { type: String, required: true },
    contentData: { type: Array, required: true },
    contentColors: { type: Array, default: () => [] }
})
</script>
<style scoped>
:deep(.ant-collapse-header) {
    padding: 4px 8px !important;
    /* 面板标题高度压缩到 24px 左右 */
    font-size: 12px;
}

:deep(.ant-collapse-content-box) {
    padding: 4px 8px !important;
    /* 面板内容内边距压缩 */
}
</style>