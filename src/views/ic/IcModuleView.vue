<script setup>
import { computed } from 'vue'
import PageHero from '../../components/PageHero.vue'
import CodeBlock from '../../components/CodeBlock.vue'
import { icModules } from '../../data/ic'

const props = defineProps({
  module: { type: String, required: true }
})

const mod = computed(() => icModules[props.module])
</script>

<template>
  <div v-if="mod" class="ic-theme ic-module">
    <PageHero
      :eyebrow="mod.eyebrow"
      :title="mod.title"
      :desc="mod.desc"
      :stats="mod.stats"
    />

    <template v-for="(s, i) in mod.sections" :key="i">
      <section class="section" :class="{ alt: i % 2 === 1 }">
        <div class="container">
          <div v-if="s.title" class="section-head" v-reveal>
            <p v-if="s.eyebrow" class="eyebrow">{{ s.eyebrow }}</p>
            <h2 class="section-title">{{ s.title }}</h2>
            <p v-if="s.desc" class="section-desc">{{ s.desc }}</p>
          </div>

          <!-- 卡片 -->
          <div
            v-if="s.type === 'cards'"
            class="ic-cards"
            :class="`cols-${s.cols || 3}`"
          >
            <article
              v-for="(c, j) in s.items"
              :key="c.title"
              class="card ic-card"
              v-reveal="(j % 3) * 45"
            >
              <span v-if="c.tag" class="tag" :class="c.tagType || 'tag-indigo'">{{ c.tag }}</span>
              <h3>{{ c.title }}</h3>
              <p>{{ c.desc }}</p>
              <div v-if="c.meta && c.meta.length" class="meta-row">
                <span v-for="m in c.meta" :key="m" class="tag tag-slate">{{ m }}</span>
              </div>
            </article>
          </div>

          <!-- 表格 -->
          <div v-else-if="s.type === 'table'" class="table-wrap" v-reveal>
            <table class="data-table">
              <thead>
                <tr>
                  <th v-for="col in s.columns" :key="col">{{ col }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, r) in s.rows" :key="r">
                  <td v-for="(cell, c) in row" :key="c">
                    <strong v-if="c === 0">{{ cell }}</strong>
                    <template v-else>{{ cell }}</template>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- 阶段 / 环节 -->
          <div v-else-if="s.type === 'steps'" class="ic-steps">
            <article
              v-for="(st, j) in s.items"
              :key="st.index"
              class="ic-step"
              v-reveal="j * 45"
            >
              <div class="ic-step-side">
                <span class="ic-step-index">{{ st.index }}</span>
                <span class="ic-step-term">{{ st.term }}</span>
              </div>
              <div class="ic-step-body">
                <h3>{{ st.title }}</h3>
                <p class="ic-step-goal">目标：{{ st.goal }}</p>
                <div class="meta-row">
                  <span v-for="t in st.tasks" :key="t" class="tag tag-blue">{{ t }}</span>
                </div>
                <p class="ic-step-out"><strong>产出</strong>{{ st.deliverable }}</p>
              </div>
            </article>
          </div>

          <!-- 流程 -->
          <div v-else-if="s.type === 'flow'" class="ic-flow">
            <article
              v-for="(f, j) in s.items"
              :key="f.index"
              class="flow-step ic-flow-step"
              v-reveal="j * 55"
            >
              <span class="flow-index">{{ f.index }}</span>
              <h4>{{ f.title }}</h4>
              <p>{{ f.desc }}</p>
            </article>
          </div>

          <!-- 列表 -->
          <ul
            v-else-if="s.type === 'list'"
            class="ic-list"
            :class="{ ordered: s.ordered }"
            v-reveal
          >
            <li v-for="(item, j) in s.items" :key="j">
              <span class="ic-list-no">{{ String(j + 1).padStart(2, '0') }}</span>
              <span>{{ item }}</span>
            </li>
          </ul>

          <!-- 代码 -->
          <CodeBlock
            v-else-if="s.type === 'code'"
            :title="s.title"
            :lang="s.lang || 'bash'"
            :code="s.code"
          />

          <!-- 提示 -->
          <p v-else-if="s.type === 'note'" class="note-box" v-reveal>{{ s.text }}</p>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.ic-cards {
  display: grid;
  gap: 18px;
}
.ic-cards.cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.ic-cards.cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.ic-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 24px;
}
.ic-card h3 {
  margin: 12px 0 8px;
  font-size: 16px;
  line-height: 1.5;
}
.ic-card p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}
.ic-card .meta-row {
  margin-top: auto;
  padding-top: 14px;
}

.ic-steps {
  display: grid;
  gap: 14px;
}
.ic-step {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  gap: 24px;
  padding: 22px 26px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.ic-step-side {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.ic-step-index {
  color: var(--brand);
  font-family: var(--font-mono);
  font-size: 21px;
  font-weight: 700;
}
.ic-step-term {
  color: var(--muted-2);
  font-size: 11.5px;
}
.ic-step-body h3 {
  font-size: 16.5px;
}
.ic-step-goal {
  margin: 6px 0 12px;
  color: var(--muted);
  font-size: 13px;
}
.ic-step-out {
  margin-top: 13px;
  padding-top: 12px;
  border-top: 1px dashed var(--line);
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.75;
}
.ic-step-out strong {
  margin-right: 10px;
  color: var(--ink-2);
  font-size: 11px;
  letter-spacing: 0.04em;
}

.ic-flow {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 16px;
}
.ic-flow-step::after {
  display: none;
}

.ic-list {
  display: grid;
  gap: 13px;
}
.ic-list li {
  display: flex;
  gap: 14px;
  padding: 14px 18px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink-2);
  font-size: 13.5px;
  line-height: 1.7;
}
.ic-list-no {
  flex-shrink: 0;
  color: var(--brand);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 700;
  padding-top: 3px;
}

@media (max-width: 1024px) {
  .ic-cards.cols-3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ic-step {
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 18px;
  }
}

@media (max-width: 720px) {
  .ic-cards.cols-2,
  .ic-cards.cols-3 {
    grid-template-columns: 1fr;
  }
  .ic-step {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 20px;
  }
  .ic-step-side {
    flex-direction: row;
    align-items: baseline;
    gap: 10px;
  }
  .ic-step-index {
    font-size: 18px;
  }
}
</style>
