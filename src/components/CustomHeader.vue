<template>
    <a-layout-header class="custom-header">
        <!-- 左侧 Logo & 标题 -->
        <div class="header-left">
            <img :src="logo" alt="Logo" class="logo" />
            <span class="title">{{ title }}</span>
        </div>

        <!-- 中间 Tabs -->
        <a-tabs v-model:activeKey="activeTabKey" type="editable-card" hide-add @edit="onTabEdit" @tabClick="onTabClick"
            class="tabs-container">
            <a-tab-pane v-for="tab in tabs" :key="tab.key" :tab="tab.title" :closable="tab.closable" />
        </a-tabs>

        <!-- 右侧菜单 -->
        <a-menu v-model:selectedKeys="selectedNavKeys" mode="horizontal" theme="dark" class="nav-menu">

            <a-menu-item key="dashboard" @click="addTab('dashboard', '控制台')">
                控制台
            </a-menu-item>
            <a-menu-item key="analytics" @click="addTab('analytics', '数据分析')">
                数据分析
            </a-menu-item>
            <a-menu-item key="settings" @click="addTab('settings', '系统设置')">
                <a-tooltip title="系统设置">
                    <SettingOutlined />
                </a-tooltip>
            </a-menu-item>
        </a-menu>

        <!-- 1️⃣ 主题切换按钮（最右侧） -->
        <a-tooltip title="切换主题">
            <a-button type="text" @click="theme.toggle">
                <IconFont :type="theme.isDark ? 'icon-moon' : 'icon-sun'" />
            </a-button>
        </a-tooltip>
    </a-layout-header>
</template>
  
<script setup>
import { ref, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import {
    SettingOutlined
} from '@ant-design/icons-vue'
const theme = useThemeStore()

import HomeView from '@/views/HomeView.vue'
import Dashboard from '@/views/Dashboard.vue'
import Analytics from '@/views/Analytics.vue'
import Settings from '@/views/Settings.vue'

const props = defineProps({
    logo: { type: String, default: 'https://via.placeholder.com/32x32/1890ff/fff?text=LOGO' },
    title: { type: String, default: '管理系统' }
})

const router = useRouter()
const route = useRoute()

const routeMap = {
    homeview: { title: '首页', component: HomeView },
    dashboard: { title: '控制台', component: Dashboard },
    analytics: { title: '数据分析', component: Analytics },
    settings: { title: '系统设置', component: Settings }
}

const tabs = ref([{ key: 'homeview', title: '首页', closable: false }])
const activeTabKey = ref('homeview')
const selectedNavKeys = ref(['homeview'])

/* 2️⃣ 已存在 tab 则不再添加 */
function addTab(key, title) {
    if (tabs.value.some(t => t.key === key)) {
        // 已存在，仅激活
        activeTabKey.value = key
        router.push({ name: key })
        return
    }
    tabs.value.push({ key, title, closable: key !== 'homeview' })
    activeTabKey.value = key
    router.push({ name: key })
}

function onTabEdit(targetKey, action) {
    if (action === 'remove') {
        const idx = tabs.value.findIndex(t => t.key === targetKey)
        tabs.value.splice(idx, 1)
        if (activeTabKey.value === targetKey) {
            const nextTab = tabs.value[idx - 1] || tabs.value[0]
            activeTabKey.value = nextTab.key
            router.push({ name: nextTab.key })
        }
    }
}

function onTabClick(tab) {
    console.log('tab', tab);
    router.push({ name: tab })
}

</script>
  
<style scoped>
.custom-header {
    height: 48px;
    padding: 0 16px;
    display: flex;
    align-items: center;
    background: #001529;
    color: #fff;
}

.header-left {
    display: flex;
    align-items: center;
    margin-right: 12px;
}

.logo {
    width: 24px;
    height: 24px;
    margin-right: 8px;
}

.title {
    font-size: 16px;
    font-weight: 600;
}

/* 中间 Tabs */
.tabs-container {
    flex: 1 1 auto;
    margin-right: 12px;
    min-width: 0;
    height: 32px;
    line-height: 32px;
}

/* 菜单文字 & 图标垂直居中 */
:deep(.ant-menu-item) {
    display: flex !important;
    align-items: center;
    justify-content: center;
    height: 48px;
}

/* 3️⃣ tab 文字垂直居中 */
:deep(.ant-tabs-nav) {
    margin: 0;
}

:deep(.ant-tabs-tab) {
    color: rgba(255, 255, 255, 0.65);
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    height: 32px;
    padding: 0 12px;
}

:deep(.ant-tabs-tab-active) {
    color: #fff;
    background: rgba(255, 255, 255, 0.2);
}

:deep(.ant-tabs-tab-remove) {
    color: rgba(255, 255, 255, 0.65);
}

/* 右侧菜单 */
.nav-menu {
    flex-shrink: 0;
    background: transparent !important;
    border-bottom: none;
    margin-right: 12px;
    height: 48px;
}

/* 主题按钮 */
.theme-btn {
    color: #fff;
    font-size: 18px;
}
</style>