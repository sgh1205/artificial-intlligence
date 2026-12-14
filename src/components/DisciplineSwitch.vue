<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

defineProps({
  block: { type: Boolean, default: false }
})

const route = useRoute()
const router = useRouter()

const isIC = computed(() => route.path.startsWith('/ic'))

function go(target) {
  if ((target === 'ic') === isIC.value) return
  const slug = isIC.value ? route.path.replace(/^\/ic/, '') : route.path
  const next =
    target === 'ic'
      ? slug === '' || slug === '/'
        ? '/ic'
        : `/ic${slug}`
      : slug === '' || slug === '/'
        ? '/'
        : slug
  router.push(next)
}
</script>

<template>
  <div class="discipline-switch" :class="{ block }" role="group" aria-label="切换学科">
    <button type="button" :class="{ active: !isIC }" @click="go('ai')">人工智能</button>
    <button type="button" :class="{ active: isIC }" @click="go('ic')">集成电路</button>
  </div>
</template>
