<script setup>
import { RouterView } from 'vue-router'
import CustomHeader from '@/components/CustomHeader.vue'
import { theme as antdTheme } from 'ant-design-vue'
import { useThemeStore } from '@/stores/theme'
import { computed } from 'vue'

const logoUrl = '/img/logo.jpg'
const themeStore = useThemeStore()

const themeCfg = computed(() =>
  themeStore.isDark
    ? { algorithm: antdTheme.darkAlgorithm }
    : { algorithm: antdTheme.defaultAlgorithm }
)
</script>

<template>
  <a-config-provider :theme="themeCfg">
    <a-layout>
      <CustomHeader :logo="logoUrl" title="GSTAR" />
      <a-layout-content>
        <RouterView />
      </a-layout-content>
    </a-layout>
  </a-config-provider>
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
