import { createRouter, createWebHashHistory } from 'vue-router'

const icModules = {
  curriculum: '课程体系与知识图谱',
  algorithms: '核心设计方法',
  applications: '应用场景',
  trends: '发展趋势',
  frameworks: 'EDA 与开源工具',
  hardware: '从 RTL 到芯片',
  platforms: '学习平台与竞赛',
  career: '就业方向',
  graduate: '考研方向'
}

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: { title: '首页', nav: '首页' }
  },
  {
    path: '/curriculum',
    name: 'curriculum',
    component: () => import('../views/CurriculumView.vue'),
    meta: { title: '课程体系与知识图谱', nav: '学习路径' }
  },
  {
    path: '/algorithms',
    name: 'algorithms',
    component: () => import('../views/AlgorithmsView.vue'),
    meta: { title: '常用算法与模型', nav: '算法模型' }
  },
  {
    path: '/applications',
    name: 'applications',
    component: () => import('../views/ApplicationsView.vue'),
    meta: { title: '应用场景', nav: '应用场景' }
  },
  {
    path: '/trends',
    name: 'trends',
    component: () => import('../views/TrendsView.vue'),
    meta: { title: '发展趋势', nav: '发展趋势' }
  },
  {
    path: '/frameworks',
    name: 'frameworks',
    component: () => import('../views/FrameworksView.vue'),
    meta: { title: '开源框架', nav: '开源框架' }
  },
  {
    path: '/hardware',
    name: 'hardware',
    component: () => import('../views/HardwareView.vue'),
    meta: { title: '软件与硬件结合', nav: '软硬结合' }
  },
  {
    path: '/platforms',
    name: 'platforms',
    component: () => import('../views/PlatformsView.vue'),
    meta: { title: '学习平台与竞赛', nav: '平台竞赛' }
  },
  {
    path: '/career',
    name: 'career',
    component: () => import('../views/CareerView.vue'),
    meta: { title: '就业方向', nav: '就业' }
  },
  {
    path: '/graduate',
    name: 'graduate',
    component: () => import('../views/GraduateView.vue'),
    meta: { title: '考研方向', nav: '考研' }
  },

  /* ---------- 集成电路学科 ---------- */
  {
    path: '/ic',
    name: 'ic-home',
    component: () => import('../views/ic/IcHomeView.vue'),
    meta: { title: '首页' }
  },
  ...Object.entries(icModules).map(([module, title]) => ({
    path: `/ic/${module}`,
    name: `ic-${module}`,
    component: () => import('../views/ic/IcModuleView.vue'),
    props: { module },
    meta: { title }
  })),
  { path: '/ic/:pathMatch(.*)*', redirect: '/ic' },

  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

router.afterEach((to) => {
  const isIC = to.path.startsWith('/ic')
  const suffix = isIC ? 'IC Compass' : 'AI Compass'
  const fallback = isIC ? 'IC Compass · 集成电路学习指南' : 'AI Compass · 人工智能学习指南'
  document.title = to.meta.title ? `${to.meta.title} · ${suffix}` : fallback
})

export default router
