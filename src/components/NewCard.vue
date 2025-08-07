<template>
    <a-card hoverable class="new-card" @click="$emit('add')">
        <div class="plus-content">
            <PlusOutlined style="font-size: 28px; color: #aaa;" />
        </div>
    </a-card>
</template>
  
<script setup>
import { PlusOutlined } from '@ant-design/icons-vue'
</script>
<style scoped>
.new-card {
    height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px dashed #d9d9d9;
}
</style>