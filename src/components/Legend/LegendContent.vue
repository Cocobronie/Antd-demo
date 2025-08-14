<template>
    <div class="legend-content">
        <!-- segment：长方形 -->
        <template v-if="type === 'segment'">
            <div v-for="seg in segments" :key="seg.label" class="segment-item">
                <span class="rect" :style="{ backgroundColor: seg.color }" />
                <span class="label">{{ seg.label }}</span>
            </div>
        </template>

        <!-- enum：圆圈 -->
        <template v-if="type === 'enum'">
            <div v-for="[label, color] in data" :key="label" class="enum-item">
                <span class="circle" :style="{ backgroundColor: color }" />
                <span class="label">{{ label }}</span>
            </div>
        </template>
    </div>
</template>
  
<script setup>
import { computed } from 'vue'

const props = defineProps({
    type: { type: String, required: true }, // segment | enum
    data: { type: Array, required: true }, // [[label,color]] 或 stops
    colors: { type: Array, default: () => [] }
})

const segments = computed(() => {
    if (props.type === 'enum') return []
    const stops = props.data.flat()
    return stops.slice(0, -1).map((lower, i) => ({
        label: `[${lower}, ${stops[i + 1]})`,
        color: props.colors[i]
    }))
})
</script>
  
<style scoped>
.legend-content {
    font-size: 12px;
    line-height: 1.2;
    padding: 0
}

.segment-item,
.enum-item {
    display: flex;
    align-items: center;
    margin-bottom: 3px
}

.rect {
    width: 10px;
    height: 6px;
    border-radius: 1px;
    margin-right: 4px
}

.circle {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-right: 4px
}

.label {
    color: #262626
}</style>