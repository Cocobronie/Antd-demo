import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/homeview',
    children: [
      { name: 'homeview', path: '/homeview', component: () => import('@/views/HomeView.vue') },
      { name: 'dashboard', path: '/dashboard', component: () => import('@/views/Dashboard.vue') },
      { name: 'analytics', path: '/analytics', component: () => import('@/views/Analytics.vue') },
      { name: 'settings', path: '/settings', component: () => import('@/views/Settings.vue') }
    ]
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})