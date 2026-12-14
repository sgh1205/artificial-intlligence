<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isIC = computed(() => route.path.startsWith('/ic'))
const base = computed(() => (isIC.value ? '/ic' : ''))
const brand = computed(() => (isIC.value ? 'IC Compass' : 'AI Compass'))
const subtitle = computed(() =>
  isIC.value ? '集成电路学习指南' : '人工智能学习指南'
)
</script>

<template>
  <footer class="site-footer" :class="{ 'ic-theme': isIC }">
    <div class="container footer-inner">
      <div class="footer-brand">
        <div class="brand-text">
          <strong>{{ brand }}</strong>
          <small>为大学生构建的{{ subtitle }}学习地图</small>
        </div>
        <p v-if="isIC">
          从器件物理到数字与模拟设计，从 EDA 工具到流片验证，
          用一条完整的设计链路回答“集成电路到底该怎么学”。
        </p>
        <p v-else>
          从数学基础到算法实现，从应用落地到就业考研，
          用一条清晰的路径回答“人工智能到底该怎么学”。
        </p>
      </div>

      <div class="footer-col">
        <h4>学习</h4>
        <router-link :to="`${base}/curriculum`">{{ isIC ? '课程体系与知识图谱' : '课程体系与图谱' }}</router-link>
        <router-link :to="`${base}/algorithms`">{{ isIC ? '核心设计方法' : '常用算法与模型' }}</router-link>
        <router-link :to="`${base}/frameworks`">{{ isIC ? 'EDA 与开源工具' : '开源框架' }}</router-link>
        <router-link :to="`${base}/applications`">行业应用场景</router-link>
        <router-link :to="`${base}/hardware`">{{ isIC ? '从 RTL 到芯片' : '软件与硬件结合' }}</router-link>
      </div>

      <div class="footer-col">
        <h4>规划</h4>
        <router-link :to="`${base}/trends`">技术发展趋势</router-link>
        <router-link :to="`${base}/platforms`">学习平台与竞赛</router-link>
        <router-link :to="`${base}/career`">就业岗位要求</router-link>
        <router-link :to="`${base}/graduate`">考研方向与科目</router-link>
      </div>

      <div class="footer-col">
        <h4>说明</h4>
        <p class="footer-note">
          本项目为纯前端学习型网站，所有内容整理自公开课程体系、
          技术文档与行业招聘信息，仅用于学习参考。
        </p>
        <p class="footer-note">内容整理 · 2025 / 2026</p>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <span>{{ brand }} · {{ subtitle }}</span>
        <span>Vue 3 + Vite · 纯前端实现</span>
      </div>
    </div>
  </footer>
</template>
