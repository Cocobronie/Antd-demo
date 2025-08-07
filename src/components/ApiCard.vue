<template>
    <a-card hoverable class="api-card" @click="$emit('click')">
        <a-card-meta>
            <template #title>
                <div class="card-title">
                    <!-- 如果是组件 -->
                    <component v-if="typeof info.icon === 'function'" :is="info.icon"
                        :style="{ color: info.color, marginRight: '8px', fontSize: '20px' }" />
                    <!-- 如果是上传的图片 -->
                    <img v-else :src="info.icon" class="custom-icon" alt="icon" />
                    <span>{{ info.name }}</span>
                </div>
            </template>
            <template #description>
                {{ info.description }}
            </template>
        </a-card-meta>
    </a-card>
</template>
  
<script setup>
defineProps({ info: Object })
</script>
  
<style scoped>
.api-card {
    height: 120px;
    display: flex;
    align-items: center;
    padding: 12px;
}

.card-title {
    display: flex;
    align-items: center;
}

.custom-icon {
    width: 20px;
    height: 20px;
    margin-right: 8px;
    object-fit: cover;
    border-radius: 2px;
}
</style>