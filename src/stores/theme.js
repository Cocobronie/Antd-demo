import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useThemeStore = defineStore('theme', () => {
    const isDark = ref(localStorage.getItem('antd-theme') === 'dark')

    function toggle() {
        isDark.value = !isDark.value
        localStorage.setItem('antd-theme', isDark.value ? 'dark' : 'light')
    }

    return { isDark, toggle }
})