<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import DisciplineSwitch from './DisciplineSwitch.vue'

const route = useRoute()
const open = ref(false)

const isIC = computed(() => route.path.startsWith('/ic'))

const aiNavs = [
  { to: '/', label: '首页' },
  { to: '/curriculum', label: '学习路径' },
  { to: '/algorithms', label: '算法模型' },
  { to: '/applications', label: '应用场景' },
  { to: '/trends', label: '发展趋势' },
  { to: '/frameworks', label: '开源框架' },
  { to: '/hardware', label: '软硬结合' },
  { to: '/platforms', label: '平台竞赛' },
  { to: '/career', label: '就业方向' },
  { to: '/graduate', label: '考研方向' }
]

const icNavs = [
  { to: '/ic', label: '首页' },
  { to: '/ic/curriculum', label: '知识图谱' },
  { to: '/ic/algorithms', label: '设计方法' },
  { to: '/ic/applications', label: '应用场景' },
  { to: '/ic/trends', label: '发展趋势' },
  { to: '/ic/frameworks', label: 'EDA 工具' },
  { to: '/ic/hardware', label: '设计流程' },
  { to: '/ic/platforms', label: '平台竞赛' },
  { to: '/ic/career', label: '就业方向' },
  { to: '/ic/graduate', label: '考研方向' }
]

const navs = computed(() => (isIC.value ? icNavs : aiNavs))
const home = computed(() => (isIC.value ? '/ic' : '/'))
const start = computed(() => (isIC.value ? '/ic/curriculum' : '/curriculum'))

watch(
  () => route.path,
  () => (open.value = false)
)
</script>

<template>
  <header class="site-header" :class="{ 'ic-header': isIC }">
    <div class="container header-inner">
      <router-link :to="home" class="brand" :aria-label="`${isIC ? 'IC' : 'AI'} Compass 首页`">
        <span class="brand-mark" :class="{ 'ic-mark': isIC }" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path
              d="M8 22 15 8l3 6 3-4 4 12"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle cx="15" cy="8" r="2.2" fill="currentColor" />
            <circle cx="24" cy="22" r="2.2" fill="currentColor" />
          </svg>
        </span>
        <span class="brand-text">
          <strong>{{ isIC ? 'IC Compass' : 'AI Compass' }}</strong>
          <small>{{ isIC ? '集成电路学习指南' : '人工智能学习指南' }}</small>
        </span>
      </router-link>

      <nav class="main-nav" :class="{ open }" aria-label="主导航">
        <DisciplineSwitch block class="switch-mobile" />
        <router-link
          v-for="item in navs"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          exact-active-class="active"
        >
          {{ item.label }}
        </router-link>
        <router-link :to="start" class="btn btn-primary nav-cta">开始学习</router-link>
      </nav>

      <div class="header-actions">
        <DisciplineSwitch class="switch-desktop" />
        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="open"
          aria-label="切换菜单"
          @click="open = !open"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
</template>
