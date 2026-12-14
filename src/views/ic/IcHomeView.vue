<script setup>
import DisciplineSwitch from '../../components/DisciplineSwitch.vue'
import { icEntries } from '../../data/ic'
</script>

<template>
  <div class="ic-theme ic-home">
    <!-- Hero -->
    <section class="ic-hero">
      <div class="ic-hero-bg" aria-hidden="true">
        <span class="ic-grid"></span>
        <span class="ic-glow ic-glow-a"></span>
        <span class="ic-glow ic-glow-b"></span>
      </div>
      <div class="container ic-hero-inner">
        <div class="ic-hero-copy">
          <p class="ic-badge">
            <span class="ic-pulse"></span>
            IC COMPASS · 大学生集成电路学习指南
          </p>
          <h1>
            从晶体管到芯片，<br />
            把设计链路<span class="ic-grad">走通</span>
          </h1>
          <p class="ic-lead">
            从器件物理到数字与模拟设计，从 EDA 工具到流片验证。
            这里回答三个问题：<strong>学什么、怎么练、毕业能做什么</strong>。
          </p>
          <div class="ic-actions">
            <router-link to="/ic/curriculum" class="btn btn-primary">查看知识图谱</router-link>
            <router-link to="/ic/hardware" class="btn btn-light">走一遍设计流程</router-link>
          </div>
          <ul class="ic-points">
            <li>8 个设计环节</li>
            <li>9 类设计方法</li>
            <li>12 个开源工具</li>
            <li>10 类就业岗位</li>
          </ul>
        </div>

        <div class="chip-visual" aria-hidden="true">
          <div class="chip">
            <span class="chip-pin top p1"></span>
            <span class="chip-pin top p2"></span>
            <span class="chip-pin top p3"></span>
            <span class="chip-pin bottom p1"></span>
            <span class="chip-pin bottom p2"></span>
            <span class="chip-pin bottom p3"></span>
            <span class="chip-pin left p1"></span>
            <span class="chip-pin left p2"></span>
            <span class="chip-pin right p1"></span>
            <span class="chip-pin right p2"></span>
            <div class="chip-die">
              <span class="chip-core">IC</span>
              <span class="chip-sub">SILICON</span>
            </div>
          </div>
          <span class="chip-tag tag-t1">器件</span>
          <span class="chip-tag tag-t2">模拟</span>
          <span class="chip-tag tag-t3">数字</span>
          <span class="chip-tag tag-t4">EDA</span>
        </div>
      </div>
    </section>

    <!-- 入口 -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal>
          <p class="eyebrow">Start Here</p>
          <h2 class="section-title">九个板块，覆盖从课堂到流片</h2>
          <p class="section-desc">
            和人工智能学科相同的学习框架：先建立知识地图，再学习方法与工具，最后落到岗位与升学。
          </p>
        </div>

        <div class="ic-entry-grid">
          <router-link
            v-for="(item, i) in icEntries"
            :key="item.to"
            :to="item.to"
            class="ic-entry"
            :class="{ featured: item.featured }"
            :style="{ '--accent': item.accent }"
            v-reveal="(i % 3) * 45"
          >
            <span class="ic-entry-index">{{ item.index }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <span class="ic-entry-arrow">→</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- 学科切换说明 -->
    <section class="section alt">
      <div class="container switch-band">
        <div>
          <p class="eyebrow">Two Disciplines</p>
          <h2 class="section-title">一套框架，两个学科</h2>
          <p class="section-desc">
            人工智能与集成电路共享同一套学习结构。你在任意页面点击右上角的切换按钮，
            都会停留在同一板块，只切换学科内容。
          </p>
        </div>
        <div class="switch-box">
          <span class="switch-label">当前学科</span>
          <DisciplineSwitch block />
          <p class="switch-hint">也可以随时切换回人工智能，进度页面对齐。</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ic-hero {
  position: relative;
  overflow: hidden;
  background: linear-gradient(165deg, #071019 0%, #0a1b22 45%, #0b1226 100%);
  color: #fff;
}
.ic-hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.ic-grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  background-size: 54px 54px;
  mask-image: radial-gradient(ellipse at 65% 40%, #000 20%, transparent 72%);
  -webkit-mask-image: radial-gradient(ellipse at 65% 40%, #000 20%, transparent 72%);
}
.ic-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
}
.ic-glow-a {
  width: 420px;
  height: 420px;
  top: -120px;
  right: 6%;
  background: #0d9488;
}
.ic-glow-b {
  width: 360px;
  height: 360px;
  bottom: -140px;
  left: 4%;
  background: #1d4ed8;
  opacity: 0.35;
}
.ic-hero-inner {
  position: relative;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: 48px;
  padding-top: 76px;
  padding-bottom: 84px;
}
.ic-badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 7px 14px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: #b9c6d8;
  font-size: 11.5px;
  letter-spacing: 0.08em;
}
.ic-pulse {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2dd4bf;
  box-shadow: 0 0 0 4px rgba(45, 212, 191, 0.18);
}
.ic-hero h1 {
  margin: 22px 0 18px;
  color: #fff;
  font-size: clamp(34px, 4.4vw, 56px);
  line-height: 1.14;
  letter-spacing: -0.02em;
}
.ic-grad {
  background: linear-gradient(100deg, #2dd4bf, #38bdf8 55%, #fbbf24);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.ic-lead {
  max-width: 560px;
  color: #a9b7cc;
  font-size: 15.5px;
  line-height: 1.9;
}
.ic-lead strong {
  color: #e7eefb;
}
.ic-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}
.ic-points {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 24px;
  margin-top: 34px;
  padding-top: 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}
.ic-points li {
  position: relative;
  padding-left: 16px;
  color: #9fb0c8;
  font-size: 12.5px;
}
.ic-points li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 8px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #2dd4bf;
}

/* 芯片图形 */
.chip-visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 320px;
}
.chip {
  position: relative;
  width: 250px;
  height: 250px;
  border-radius: 26px;
  background: linear-gradient(150deg, #143239, #0c1c2a 60%, #101a33);
  border: 1px solid rgba(45, 212, 191, 0.28);
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.5), inset 0 0 40px rgba(45, 212, 191, 0.08);
  display: grid;
  place-items: center;
}
.chip-pin {
  position: absolute;
  background: rgba(148, 163, 184, 0.5);
}
.chip-pin.top,
.chip-pin.bottom {
  width: 18px;
  height: 26px;
  border-radius: 4px;
}
.chip-pin.left,
.chip-pin.right {
  width: 26px;
  height: 18px;
  border-radius: 4px;
}
.chip-pin.top { top: -26px; }
.chip-pin.bottom { bottom: -26px; }
.chip-pin.left { left: -26px; }
.chip-pin.right { right: -26px; }
.chip-pin.p1 { left: 36px; }
.chip-pin.p2 { left: 50%; transform: translateX(-50%); }
.chip-pin.p3 { right: 36px; }
.chip-pin.left.p1 { top: 36px; }
.chip-pin.left.p2 { bottom: 36px; }
.chip-pin.right.p1 { top: 36px; }
.chip-pin.right.p2 { bottom: 36px; }
.chip-die {
  display: grid;
  place-items: center;
  width: 150px;
  height: 150px;
  border-radius: 18px;
  background:
    repeating-linear-gradient(0deg, rgba(45, 212, 191, 0.14) 0 1px, transparent 1px 16px),
    repeating-linear-gradient(90deg, rgba(45, 212, 191, 0.14) 0 1px, transparent 1px 16px),
    linear-gradient(150deg, rgba(13, 148, 136, 0.35), rgba(8, 47, 73, 0.9));
  border: 1px solid rgba(45, 212, 191, 0.4);
}
.chip-core {
  display: block;
  color: #e6fffb;
  font-family: var(--font-mono);
  font-size: 34px;
  font-weight: 700;
  letter-spacing: 0.06em;
}
.chip-sub {
  display: block;
  margin-top: 2px;
  color: #5eead4;
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.24em;
}
.chip-tag {
  position: absolute;
  padding: 5px 11px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  background: rgba(9, 20, 32, 0.82);
  color: #a8bdd4;
  font-size: 11px;
}
.tag-t1 { top: 4%; left: 0; }
.tag-t2 { top: 22%; right: -4%; }
.tag-t3 { bottom: 20%; left: -6%; }
.tag-t4 { bottom: 2%; right: 4%; }

/* 入口 */
.ic-entry-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.ic-entry {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}
.ic-entry::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--accent);
  opacity: 0.85;
}
.ic-entry:hover {
  transform: translateY(-3px);
  border-color: #d5dcf0;
  box-shadow: var(--shadow);
}
.ic-entry-index {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
}
.ic-entry h3 {
  margin: 10px 0 7px;
  font-size: 16.5px;
}
.ic-entry p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.75;
}
.ic-entry-arrow {
  margin-top: 16px;
  color: var(--accent);
  font-size: 15px;
}
.ic-entry.featured {
  background: linear-gradient(135deg, #0a1b22 0%, #0d2a33 55%, #132039 100%);
  border-color: transparent;
}
.ic-entry.featured h3,
.ic-entry.featured .ic-entry-arrow {
  color: #fff;
}
.ic-entry.featured p {
  color: #9fb3c7;
}
.ic-entry.featured .ic-entry-index {
  color: #5eead4;
}

/* 切换说明 */
.switch-band {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr;
  gap: 44px;
  align-items: center;
}
.switch-box {
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.switch-label {
  display: block;
  margin-bottom: 10px;
  color: var(--muted-2);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.switch-hint {
  margin-top: 12px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.7;
}

@media (max-width: 1024px) {
  .ic-hero-inner {
    grid-template-columns: 1fr;
    padding-top: 60px;
    padding-bottom: 64px;
  }
  .chip-visual {
    display: none;
  }
  .ic-entry-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .switch-band {
    grid-template-columns: 1fr;
    gap: 26px;
  }
}

@media (max-width: 720px) {
  .ic-entry-grid {
    grid-template-columns: 1fr;
  }
}
</style>
