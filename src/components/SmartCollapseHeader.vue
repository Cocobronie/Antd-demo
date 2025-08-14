<template>
    <div class="smart-header" @click="$emit('click')">
        <span>{{ title }}</span>

        <!-- 图标只在展开时出现 -->
        <template v-if="isActive">
            <EyeOutlined class="panel-icon panel-eye" :type="visible ? 'eye' : 'eye-invisible'"
                @click.stop="$emit('toggleVisible')" />
            <CloseOutlined class="panel-icon panel-close" @click.stop="$emit('close')" />
        </template>
    </div>
</template>
  
<script setup>
import { EyeOutlined, CloseOutlined } from '@ant-design/icons-vue'
defineProps({
    title: String,
    isActive: Boolean,
    visible: Boolean
})
defineEmits(['click', 'toggleVisible', 'close'])
</script>
  
<style scoped>
.smart-header {
    position: relative;
    padding-right: 80px;
    cursor: pointer;
}

.panel-icon {
    position: absolute;
    top: 0;
    font-size: 16px;
    cursor: pointer;
    color: #666;
    transition: color 0.2s;
}

.panel-icon:hover {
    color: #1890ff;
}

.panel-eye {
    right: 40px;
}

.panel-close {
    right: 12px;
}
</style>