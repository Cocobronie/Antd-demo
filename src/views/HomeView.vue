<template>
  <div class="home-view">
    <!-- 左侧聊天 -->
    <aside class="chat-panel">
      <ChatWindow />
    </aside>

    <!-- 中间地图 -->
    <main class="map-panel">
      <MapViewer />
    </main>

    <!-- 右侧工具栏 -->
    <aside class="tool-panel">
      <ToolBar />
    </aside>
  </div>
</template>

<script setup>
/* 以下三个组件请按实际路径引入 */
import ChatWindow from '@/components/ChatWindow.vue'
import MapViewer from '@/components/MapViewer.vue'
import ToolBar from '@/components/ToolBar.vue'
</script>

<style scoped>
/* 占满整屏 */
.home-view {
  display: flex;
  height: 100vh;
  /* 也可用 100% 视父容器而定 */
  overflow: hidden;
}

/* 左侧聊天：固定宽 300px，可滚动 */
.chat-panel {
  width: 300px;
  flex-shrink: 0;
  background: #f5f5f5;
  border-right: 1px solid #e8e8e8;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 中间地图：自适应剩余宽度 */
.map-panel {
  flex: 1 1 auto;
  background: #fff;
  position: relative;
}

/* 右侧工具栏：固定宽 240px */
.tool-panel {
  width: 240px;
  flex-shrink: 0;
  background: #fafafa;
  border-left: 1px solid #e8e8e8;
}
</style>