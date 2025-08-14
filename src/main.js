import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { useThemeStore } from '@/stores/theme'
import App from './App.vue'
import router from './router'
import 'ant-design-vue/dist/reset.css';
import './assets/main.css'
import Antd from 'ant-design-vue';
import { ConfigProvider, theme } from 'ant-design-vue'
import { createFromIconfontCN } from '@ant-design/icons-vue'
import '@/assets/styles/tailwind.css'       // 如用 Tailwind
import bus from '@/common/bus.js'

const app = createApp(App)
app.config.globalProperties.$bus = bus
app.use(createPinia())
app.use(router)
app.use(Antd)

// 注册一个全局组件 IconFont
const IconFont = createFromIconfontCN({
    scriptUrl: '/iconfont/iconfont.js'   // 放在 public 里的文件
})

// 立即应用主题
const themeStore = useThemeStore()
app.component('AConfigProvider', ConfigProvider)
app.provide('theme', themeStore)   // 给子组件)

app.component('IconFont', IconFont)

app.mount('#app')
