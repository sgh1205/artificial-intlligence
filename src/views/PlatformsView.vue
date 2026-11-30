<script setup>
import PageHero from '../components/PageHero.vue'
import SectionHeader from '../components/SectionHeader.vue'
import {
  cnPlatforms,
  intlPlatforms,
  competitions,
  recognized,
  talentPrograms,
  offerPaths,
  contestTips,
  usagePlan
} from '../data/platforms'
</script>

<template>
  <div class="platforms">
    <PageHero
      eyebrow="Learn & Compete"
      title="在真实的平台上，被真实地检验"
      desc="课程解决“知道”，竞赛解决“做到”。这一页汇总大厂的学习平台、含金量高的赛事，以及竞赛如何变成实习与 offer 的现实路径。"
      :stats="[
        { value: String(cnPlatforms.length), label: '国内企业平台' },
        { value: String(intlPlatforms.length), label: '国际学习平台' },
        { value: String(competitions.length), label: '直通类赛事' },
        { value: '3 条', label: '入职路径' }
      ]"
    />

    <!-- 国内平台 -->
    <section class="section">
      <div class="container">
        <SectionHeader
          eyebrow="Chinese Platforms"
          title="大厂都在开放学习资源"
          desc="这些平台多数免费，且提供算力、数据集与真实赛题。选两三个用透，比收藏二十个链接有用。"
        />
        <div class="grid-3 plat-grid">
          <article
            v-for="(p, i) in cnPlatforms"
            :key="p.name"
            class="card plat-card"
            v-reveal="i * 45"
          >
            <div class="plat-top">
              <span class="plat-company">{{ p.company }}</span>
              <span class="tag tag-indigo">{{ p.tag }}</span>
            </div>
            <h3>{{ p.name }}</h3>
            <p class="plat-desc">{{ p.desc }}</p>
            <div class="plat-foot">
              <span class="plat-best">适合：{{ p.best }}</span>
              <a :href="p.url" target="_blank" rel="noopener noreferrer" class="plat-link">
                访问 ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 国际平台 -->
    <section class="section alt">
      <div class="container">
        <SectionHeader
          eyebrow="Global Platforms"
          title="国际平台：官方文档是最好的教材"
          desc="英文资料并不难读，先从官方教程开始，能省掉大量二手转述。"
        />
        <div class="intl-list">
          <a
            v-for="(p, i) in intlPlatforms"
            :key="p.name"
            :href="p.url"
            target="_blank"
            rel="noopener noreferrer"
            class="intl-row"
            v-reveal="i * 40"
          >
            <span class="intl-company">{{ p.company }}</span>
            <div class="intl-main">
              <h3>{{ p.name }}</h3>
              <p>{{ p.desc }}</p>
            </div>
            <span class="tag tag-slate">{{ p.tag }}</span>
            <span class="intl-arrow">↗</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 直通类竞赛 -->
    <section class="section">
      <div class="container">
        <SectionHeader
          eyebrow="Competitions"
          title="能换来面试机会的竞赛"
          desc="下面这些赛事由企业主办，赛题贴近业务，优秀选手通常能获得实习、校招绿色通道或面试机会。具体政策每年调整，以官方公告为准。"
        />
        <div class="grid-2 comp-grid">
          <article
            v-for="(c, i) in competitions"
            :key="c.name"
            class="card comp-card"
            v-reveal="(i % 2) * 50"
          >
            <div class="comp-head">
              <div>
                <h3>{{ c.name }}</h3>
                <p class="comp-host">{{ c.host }} · {{ c.cycle }}</p>
              </div>
              <span class="tag tag-rose">{{ c.channel }}</span>
            </div>
            <p class="comp-desc">{{ c.desc }}</p>
            <div class="comp-meta">
              <span>形式</span>
              <strong>{{ c.form }}</strong>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 通用竞赛 + 人才计划 -->
    <section class="section alt">
      <div class="container">
        <SectionHeader
          eyebrow="Wide Recognition"
          title="没有直通承诺，但简历认可度高"
          desc="这些比赛不直接给 offer，却是简历筛选与保研加分的重要凭证。"
        />
        <div class="table-wrap" v-reveal>
          <table class="data-table">
            <thead>
              <tr>
                <th>赛事</th>
                <th>主办</th>
                <th>证明什么</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in recognized" :key="r.name">
                <td><strong>{{ r.name }}</strong></td>
                <td>{{ r.host }}</td>
                <td>{{ r.value }}</td>
                <td>{{ r.note }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <SectionHeader
          eyebrow="Talent Programs"
          title="顶尖人才计划：比竞赛更硬的通道"
          desc="这些计划通常要求顶会论文、顶级竞赛名次或硬核工程成果，名额少但薪资与资源单独定级。"
        />
        <div class="table-wrap" v-reveal>
          <table class="data-table">
            <thead>
              <tr>
                <th>计划</th>
                <th>企业</th>
                <th>典型门槛</th>
                <th>通道</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="t in talentPrograms" :key="t.name">
                <td><strong>{{ t.name }}</strong></td>
                <td>{{ t.company }}</td>
                <td>{{ t.require }}</td>
                <td>{{ t.channel }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 路径 -->
    <section class="section">
      <div class="container">
        <SectionHeader
          eyebrow="From Contest to Offer"
          title="竞赛到 offer，中间还有三步"
          desc="拿名次只是入场券。真正决定结果的是能否通过面试、能否在实习中交付。"
        />
        <div class="flow">
          <article
            v-for="(p, i) in offerPaths"
            :key="p.step"
            class="flow-step"
            v-reveal="i * 60"
          >
            <span class="flow-index">{{ p.step }}</span>
            <h4>{{ p.title }}</h4>
            <p>{{ p.desc }}</p>
          </article>
        </div>

        <div class="tips-panel" v-reveal>
          <div class="tips-head">
            <p class="eyebrow light">How to Compete</p>
            <h3>比赛怎么打，才不浪费一学期</h3>
            <p class="tips-sub">竞赛的价值不在奖状，而在你被逼着走完的完整流程。</p>
          </div>
          <ul class="tips-list">
            <li v-for="(tip, i) in contestTips" :key="i">
              <span>{{ String(i + 1).padStart(2, '0') }}</span>
              {{ tip }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 使用节奏 -->
    <section class="section alt">
      <div class="container">
        <SectionHeader
          eyebrow="Rhythm"
          title="平台使用的时间线"
          desc="不同阶段用不同平台：入门要低摩擦，进阶要真实评测，求职要盯时间线。"
        />
        <div class="grid-3 usage-grid">
          <article
            v-for="(u, i) in usagePlan"
            :key="u.phase"
            class="card usage-card"
            v-reveal="i * 55"
          >
            <span class="tag tag-green">{{ u.phase }}</span>
            <h3>{{ u.title }}</h3>
            <p>{{ u.desc }}</p>
          </article>
        </div>

        <p class="note-box" style="margin-top: 24px" v-reveal>
          重要提醒：竞赛政策、奖学金与招聘通道每年都会调整，请以企业官方公告为准；
          任何要求付费的“内推”“保 offer”都不可信。
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.plat-card {
  display: flex;
  flex-direction: column;
  padding: 24px;
}
.plat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}
.plat-company {
  color: var(--muted-2);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
}
.plat-card h3 {
  font-size: 16px;
  line-height: 1.5;
}
.plat-desc {
  margin-top: 9px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}
.plat-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 16px;
}
.plat-best {
  color: var(--muted-2);
  font-size: 11.5px;
  line-height: 1.6;
}
.plat-link {
  flex-shrink: 0;
  color: var(--brand);
  font-size: 12.5px;
  font-weight: 600;
}
.plat-link:hover {
  text-decoration: underline;
}

/* 国际平台 */
.intl-list {
  display: grid;
  gap: 10px;
}
.intl-row {
  display: grid;
  grid-template-columns: 100px minmax(0, 1fr) auto 24px;
  align-items: center;
  gap: 18px;
  padding: 18px 22px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.intl-row:hover {
  transform: translateY(-2px);
  border-color: #d5dcf0;
  box-shadow: var(--shadow);
}
.intl-company {
  color: var(--muted-2);
  font-family: var(--font-mono);
  font-size: 11.5px;
}
.intl-main h3 {
  font-size: 15px;
}
.intl-main p {
  margin-top: 3px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.7;
}
.intl-arrow {
  color: var(--muted-2);
  font-size: 15px;
}

/* 竞赛 */
.comp-card {
  display: flex;
  flex-direction: column;
  padding: 24px;
}
.comp-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.comp-head h3 {
  font-size: 16.5px;
}
.comp-host {
  margin-top: 3px;
  color: var(--muted-2);
  font-size: 11.5px;
}
.comp-desc {
  margin-top: 13px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}
.comp-meta {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px dashed var(--line);
}
.comp-meta span {
  color: var(--muted-2);
  font-size: 10.5px;
  letter-spacing: 0.04em;
}
.comp-meta strong {
  color: var(--ink-2);
  font-size: 12.5px;
  font-weight: 600;
}

/* 提示面板 */
.tips-panel {
  display: grid;
  grid-template-columns: 0.9fr 1.5fr;
  gap: 40px;
  margin-top: 36px;
  padding: 32px;
  border-radius: var(--radius-lg);
  background: linear-gradient(150deg, #111a35, #0b1226);
  color: #fff;
}
.tips-head h3 {
  color: #fff;
  font-size: 19px;
  line-height: 1.5;
}
.tips-sub {
  margin-top: 10px;
  color: #8a99b8;
  font-size: 12.5px;
  line-height: 1.75;
}
.tips-list {
  display: grid;
  gap: 13px;
  align-content: start;
}
.tips-list li {
  display: flex;
  gap: 14px;
  color: #b7c2d8;
  font-size: 13px;
  line-height: 1.8;
}
.tips-list li span {
  flex-shrink: 0;
  color: #6d7ea3;
  font-family: var(--font-mono);
  font-size: 11px;
  padding-top: 2px;
}

/* 使用节奏 */
.usage-card h3 {
  margin: 12px 0 8px;
  font-size: 16px;
}
.usage-card p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

@media (max-width: 1024px) {
  .plat-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .intl-row { grid-template-columns: 84px minmax(0, 1fr) auto; }
  .intl-arrow { display: none; }
  .tips-panel { grid-template-columns: 1fr; gap: 24px; }
}

@media (max-width: 720px) {
  .plat-grid { grid-template-columns: 1fr; }
  .comp-grid { grid-template-columns: 1fr; }
  .usage-grid { grid-template-columns: 1fr; }
  .intl-row {
    grid-template-columns: 1fr auto;
    gap: 8px 12px;
    padding: 16px 18px;
  }
  .intl-company { grid-column: 1 / -1; }
  .intl-main { grid-column: 1 / -1; }
  .tips-panel { padding: 24px; }
}
</style>
