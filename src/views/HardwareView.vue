<script setup>
import PageHero from '../components/PageHero.vue'
import SectionHeader from '../components/SectionHeader.vue'
import CodeBlock from '../components/CodeBlock.vue'
import {
  whyCards,
  stackLayers,
  paths,
  stages,
  skillTable,
  kit,
  projects,
  mistakes,
  deployCode
} from '../data/hardware'

function pathClass(tag) {
  if (tag === '岗位多') return 'tag-indigo'
  if (tag === '落地快') return 'tag-green'
  if (tag === '前沿') return 'tag-violet'
  return 'tag-amber'
}
</script>

<template>
  <div class="hardware">
    <PageHero
      eyebrow="AI × Hardware"
      title="让模型落到硅片上"
      desc="人工智能不只是 Python 代码。往下走一层，是算子、驱动与芯片；往外走一层，是摄像头、机械臂与整机。这一页讲清楚软硬件如何结合，以及工科生该怎么学。"
      :stats="[
        { value: '4 层', label: '软硬件栈' },
        { value: '4 条', label: '结合路径' },
        { value: '5 阶段', label: '学习路线' },
        { value: '6 类', label: '入门硬件' }
      ]"
    />

    <!-- 为什么 -->
    <section class="section">
      <div class="container">
        <SectionHeader
          eyebrow="Why It Matters"
          title="为什么纯软件视角已经不够"
          desc="当模型从论文走向产品，瓶颈就从“能不能训练”变成“能不能在真实约束下稳定运行”。"
        />
        <div class="grid-4 why-grid">
          <article
            v-for="(item, i) in whyCards"
            :key="item.tag"
            class="card why-card"
            v-reveal="i * 55"
          >
            <span class="tag tag-indigo">{{ item.tag }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 分层栈 -->
    <section class="section alt">
      <div class="container">
        <SectionHeader
          eyebrow="Full Stack"
          title="一台 AI 设备的四层结构"
          desc="从上往下看是应用，从下往上看是算力。真正稀缺的人，能在这四层之间来回定位问题。"
        />

        <div class="stack">
          <article
            v-for="(layer, i) in stackLayers"
            :key="layer.level"
            class="layer"
            v-reveal="i * 60"
          >
            <div class="layer-head">
              <span class="layer-level">{{ layer.level }}</span>
              <div>
                <h3>{{ layer.title }}</h3>
                <p>你要达到：{{ layer.you }}</p>
              </div>
            </div>
            <div class="layer-cols">
              <div>
                <span class="layer-label">软件侧</span>
                <p>{{ layer.soft }}</p>
              </div>
              <div>
                <span class="layer-label">硬件侧</span>
                <p>{{ layer.hard }}</p>
              </div>
            </div>
          </article>
        </div>

        <p class="stack-foot" v-reveal>
          自检方法：随便挑一个模型，问自己“它在哪一层变慢”。回答不了，说明还停在 L4。
        </p>
      </div>
    </section>

    <!-- 四条路径 -->
    <section class="section">
      <div class="container">
        <SectionHeader
          eyebrow="Four Directions"
          title="软硬结合的四条现实路径"
          desc="四条路都需要编程基础，但侧重点不同。先选一条能坚持两年的，不要同时开四张地图。"
        />

        <div class="grid-2 path-grid">
          <article
            v-for="(p, i) in paths"
            :key="p.en"
            class="card path-card"
            v-reveal="(i % 2) * 60"
          >
            <div class="path-head">
              <div>
                <h3>{{ p.title }}</h3>
                <p class="path-en">{{ p.en }}</p>
              </div>
              <span class="tag" :class="pathClass(p.tag)">{{ p.tag }}</span>
            </div>
            <p class="path-desc">{{ p.desc }}</p>
            <div class="meta-row">
              <span v-for="c in p.core" :key="c" class="tag tag-slate">{{ c }}</span>
            </div>
            <dl class="path-facts">
              <div>
                <dt>适合谁</dt>
                <dd>{{ p.fit }}</dd>
              </div>
              <div>
                <dt>代表项目</dt>
                <dd>{{ p.project }}</dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>

    <!-- 学习路线 -->
    <section class="section alt">
      <div class="container">
        <SectionHeader
          eyebrow="Roadmap"
          title="从 C 语言到真机闭环"
          desc="不要等学完体系结构才动手。每个阶段都以一个可测量的产出结束，做不出来就回到上一阶段。"
        />

        <div class="stage-list">
          <article
            v-for="(s, i) in stages"
            :key="s.index"
            class="stage"
            v-reveal="i * 50"
          >
            <div class="stage-side">
              <span class="stage-index">{{ s.index }}</span>
              <span class="stage-term">{{ s.term }}</span>
            </div>
            <div class="stage-body">
              <h3>{{ s.title }}</h3>
              <p class="stage-goal">目标：{{ s.goal }}</p>
              <div class="meta-row">
                <span v-for="t in s.tasks" :key="t" class="tag tag-blue">{{ t }}</span>
              </div>
              <p class="stage-out"><strong>阶段产出</strong>{{ s.deliverable }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 课程对照 -->
    <section class="section">
      <div class="container">
        <SectionHeader
          eyebrow="Course Map"
          title="课程、软件、硬件三者怎么对上"
          desc="同一门课，软件侧和硬件侧的能力要求不同。右边一列是检验你是否真学会的方式。"
        />
        <div class="table-wrap" v-reveal>
          <table class="data-table">
            <thead>
              <tr>
                <th>课程</th>
                <th>软件侧要会</th>
                <th>硬件侧要懂</th>
                <th>怎么验证</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in skillTable" :key="row.course">
                <td><strong>{{ row.course }}</strong></td>
                <td>{{ row.soft }}</td>
                <td>{{ row.hard }}</td>
                <td>{{ row.verify }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 部署闭环 -->
    <section class="section alt">
      <div class="container deploy-split">
        <div v-reveal>
          <p class="eyebrow">Deploy Loop</p>
          <h2 class="section-title">一个模型上板的最小闭环</h2>
          <p class="section-desc">
            训练完成只是开始。真正的工作量在导出、编译、量化与评测：任何一个环节出错，端侧都会静默变慢或掉点。
          </p>
          <ul class="bullet-list">
            <li>导出时固定输入尺寸，避免动态 shape 带来的额外开销</li>
            <li>先跑通 FP32 基线，再逐级尝试 FP16 / INT8，每级都记录精度</li>
            <li>把预处理与后处理算进延迟，不要只测前向</li>
            <li>用功耗计或板载传感器记录整机功耗，而不只看帧率</li>
          </ul>
          <p class="note-box" style="margin-top: 22px">
            面试时能讲清“精度掉了几个点、延迟降了多少、功耗省了多少”，比背十个模型结构更有价值。
          </p>
        </div>
        <CodeBlock title="onnx → tensorrt → 端侧推理" :code="deployCode" />
      </div>
    </section>

    <!-- 硬件清单 + 项目 -->
    <section class="section">
      <div class="container">
        <SectionHeader
          eyebrow="Starter Kit"
          title="入门硬件清单（参考价）"
          desc="价格随汇率与渠道波动，仅作预算参考。原则是先租后买、先一块板再谈全家桶。"
        />
        <div class="table-wrap" v-reveal>
          <table class="data-table">
            <thead>
              <tr>
                <th>设备</th>
                <th>参考价</th>
                <th>主要用途</th>
                <th>建议</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in kit" :key="item.name">
                <td><strong>{{ item.name }}</strong></td>
                <td>{{ item.price }}</td>
                <td>{{ item.use }}</td>
                <td>{{ item.note }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <SectionHeader
          eyebrow="Project Ladder"
          title="四个可以写进简历的项目"
          desc="从单片机到机械臂，难度递增。每个都给了一个可量化的验收指标，做不到就不算完成。"
        />
        <div class="grid-2 project-grid">
          <article
            v-for="(p, i) in projects"
            :key="p.title"
            class="card project-card"
            v-reveal="(i % 2) * 60"
          >
            <div class="project-top">
              <span class="project-level">{{ p.level }}</span>
              <span class="tag tag-cyan">{{ p.stack }}</span>
            </div>
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
            <p class="project-metric">验收指标：{{ p.metric }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 误区 -->
    <section class="section alt">
      <div class="container">
        <SectionHeader
          eyebrow="Common Traps"
          title="五个最容易踩的坑"
          desc="软硬结合的学习成本高，方向错了会浪费一整年。"
        />
        <div class="trap-panel" v-reveal>
          <ul class="trap-list">
            <li v-for="(m, i) in mistakes" :key="i">
              <span>{{ String(i + 1).padStart(2, '0') }}</span>
              {{ m }}
            </li>
          </ul>
          <div class="trap-cta">
            <h3>下一步：把作品变成机会</h3>
            <p>硬件方向的作品很吃香，但要被看见，还需要竞赛与平台曝光。</p>
            <router-link to="/platforms" class="btn btn-light">查看学习平台与竞赛 →</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.why-card h3 {
  margin: 13px 0 8px;
  font-size: 16px;
}
.why-card p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

/* 分层栈 */
.stack {
  display: grid;
  gap: 14px;
}
.layer {
  display: grid;
  grid-template-columns: 0.9fr 1.4fr;
  gap: 26px;
  padding: 22px 26px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.layer-head {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}
.layer-level {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: linear-gradient(135deg, #4f46e5, #06b6d4);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 700;
}
.layer-head h3 {
  font-size: 16px;
}
.layer-head p {
  margin-top: 5px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.7;
}
.layer-cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}
.layer-label {
  display: inline-block;
  margin-bottom: 5px;
  color: var(--muted-2);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.layer-cols p {
  color: var(--ink-2);
  font-size: 12.5px;
  line-height: 1.75;
}
.stack-foot {
  margin-top: 20px;
  padding-left: 16px;
  border-left: 3px solid var(--brand);
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

/* 路径 */
.path-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.path-head h3 {
  font-size: 17.5px;
}
.path-en {
  margin-top: 2px;
  color: var(--muted-2);
  font-family: var(--font-mono);
  font-size: 10.5px;
}
.path-desc {
  margin: 14px 0 14px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}
.path-facts {
  display: grid;
  grid-template-columns: 0.7fr 1.3fr;
  gap: 16px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px dashed var(--line);
}
.path-facts dt {
  color: var(--muted-2);
  font-size: 10.5px;
  letter-spacing: 0.04em;
}
.path-facts dd {
  margin-top: 3px;
  color: var(--ink-2);
  font-size: 12.5px;
  line-height: 1.7;
}

/* 路线 */
.stage-list {
  display: grid;
  gap: 14px;
}
.stage {
  display: grid;
  grid-template-columns: 132px minmax(0, 1fr);
  gap: 24px;
  padding: 22px 26px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.stage-side {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.stage-index {
  color: var(--brand);
  font-family: var(--font-mono);
  font-size: 22px;
  font-weight: 700;
}
.stage-term {
  color: var(--muted-2);
  font-size: 11.5px;
}
.stage-body h3 {
  font-size: 16.5px;
}
.stage-goal {
  margin: 6px 0 12px;
  color: var(--muted);
  font-size: 13px;
}
.stage-out {
  margin-top: 13px;
  padding-top: 12px;
  border-top: 1px dashed var(--line);
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.75;
}
.stage-out strong {
  margin-right: 10px;
  color: var(--ink-2);
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.04em;
}

/* 部署 */
.deploy-split {
  display: grid;
  grid-template-columns: 0.92fr 1.08fr;
  gap: 46px;
  align-items: start;
}
.deploy-split .section-title {
  margin-bottom: 12px;
}
.deploy-split .section-desc {
  margin-bottom: 22px;
}

/* 项目 */
.project-grid {
  margin-top: 6px;
}
.project-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}
.project-level {
  display: grid;
  place-items: center;
  width: 34px;
  height: 26px;
  border-radius: 7px;
  background: rgba(79, 70, 229, 0.09);
  color: var(--brand);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 700;
}
.project-card h3 {
  margin-bottom: 7px;
  font-size: 16px;
}
.project-card p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}
.project-metric {
  margin-top: 13px;
  padding: 9px 12px;
  border-radius: 8px;
  background: #f6f8ff;
  color: #3c4664 !important;
  font-size: 12px !important;
}

/* 误区 */
.trap-panel {
  display: grid;
  grid-template-columns: 1.5fr 0.9fr;
  gap: 40px;
  padding: 32px;
  border-radius: var(--radius-lg);
  background: linear-gradient(150deg, #111a35, #0b1226);
  color: #fff;
}
.trap-list {
  display: grid;
  gap: 14px;
  align-content: start;
}
.trap-list li {
  display: flex;
  gap: 14px;
  color: #b7c2d8;
  font-size: 13px;
  line-height: 1.8;
}
.trap-list li span {
  flex-shrink: 0;
  color: #6d7ea3;
  font-family: var(--font-mono);
  font-size: 11px;
  padding-top: 2px;
}
.trap-cta h3 {
  color: #fff;
  font-size: 18px;
  line-height: 1.5;
}
.trap-cta p {
  margin: 10px 0 20px;
  color: #9aa8c6;
  font-size: 13px;
  line-height: 1.75;
}

@media (max-width: 1024px) {
  .why-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .layer { grid-template-columns: 1fr; gap: 16px; }
  .stage { grid-template-columns: 92px minmax(0, 1fr); gap: 18px; }
  .deploy-split { grid-template-columns: 1fr; gap: 32px; }
  .trap-panel { grid-template-columns: 1fr; gap: 26px; }
}

@media (max-width: 720px) {
  .why-grid { grid-template-columns: 1fr; }
  .path-grid { grid-template-columns: 1fr; }
  .layer-cols { grid-template-columns: 1fr; gap: 12px; }
  .stage { grid-template-columns: 1fr; gap: 12px; padding: 20px; }
  .stage-side { flex-direction: row; align-items: baseline; gap: 10px; }
  .stage-index { font-size: 18px; }
  .project-grid { grid-template-columns: 1fr; }
  .trap-panel { padding: 24px; }
}
</style>
