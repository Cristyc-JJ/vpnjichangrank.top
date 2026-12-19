<script setup lang="ts">
import { ref } from 'vue';
import { BRANDS } from '../../data/brands';
import BrandCard from './BrandCard.vue';
import CompareTool from './CompareTool.vue';
import EdgeNovaPromotion from './EdgeNovaPromotion.vue';

const openFaq = ref<number | null>(0);

const heroTags = [
  { label: '机场推荐', href: '/recommend/airport/' },
  { label: 'VPN 推荐', href: '/recommend/' },
  { label: '梯子推荐', href: '/recommend/tizi/' },
  { label: '性价比机场', href: '/recommend/value' },
  { label: '稳定机场', href: '/recommend/stable' },
  { label: '新手选购', href: '/recommend/beginner/' },
  { label: '2026 机场推荐', href: '/recommend/2026' },
  { label: '套餐对比', href: '/compare/' },
];

const faqs = [
  {
    q: 'VPN 推荐榜上的“机场订阅”和传统 VPN 客户端有什么区别？',
    a: '传统完整 VPN（如基于 WireGuard / OpenVPN 的系统级隧道客户端）通常在操作系统网络层接管全部流量；而中文语境下常被称为“机场”的服务多数采用代理订阅模式（VLESS、Trojan、Shadowsocks 等），需配合 Clash Verge Rev、Shadowrocket、v2rayN 等第三方客户端实现规则分流。本站已严格区分服务类型，不会将代理订阅虚构为系统级全局 VPN。',
  },
  {
    q: '这份 12 家品牌排行榜的排列依据是什么？是否包含商业推广？',
    a: '全站唯一主推品牌为「边缘节点」（展示位 #1，含商业推广关系）。其余 11 家品牌按官方访客接口可核验度与公开资料完整度排序。本站不虚构跨地区自动测速分数或 9.9 分，所有外链均添加 nofollow sponsored 标注。',
  },
  {
    q: '为什么部分品牌显示“官方直连 A 级”，部分显示“完整核验 B 级”？',
    a: '边缘节点、速界、快狸、可信云 4 家品牌的控制面板开放了未登录访客套餐接口，我们直接读取了实时档位；其余 8 家品牌需注册登录后才能在结算页查看实时价格，因此分级标注其公开可核验程度。',
  },
  {
    q: '新手第一次购买应该选月付还是年付？',
    a: '强烈建议优先选择最低门槛的月付或体验小包（例如 ¥15–¥25 档位）验证本地宽带运营商在晚高峰的实际连通性、客户端兼容性与目标业务表现，确认稳定后再考虑季付或年付。',
  },
  {
    q: '什么是流量倍率（1x / 2x）？会影响实际可用流量吗？',
    a: '流量倍率是指节点消耗账户流量的折算系数。例如 1x 倍率下下载 1GB 文件消耗 1GB 套餐流量；若某节点标注 2x 倍率，同样下载 1GB 会扣除 2GB 配额。购买前务必在面板或节点名称中核对倍率规则。',
  },
];

function toggleFaq(idx: number) {
  openFaq.value = openFaq.value === idx ? null : idx;
}

function scrollToBrand(slug: string) {
  const el = document.getElementById(`brand-${slug}`);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
</script>

<template>
  <div class="home-page">
    <!-- 01 紧凑精致 Hero（黑白银质感 + 微光光斑） -->
    <section class="hero-section">
      <div class="hero-orb hero-orb-1" aria-hidden="true" />
      <div class="hero-orb hero-orb-2" aria-hidden="true" />
      <div class="top-container hero-inner">
        <div class="hero-pill-row">
          <span class="badge-black">2026-2027 持续核验</span>
          <span class="badge-silver">机场推荐 · VPN 推荐 · 梯子品牌资料库</span>
        </div>
        <h1 class="hero-h1">2026-2027 机场与 VPN 推荐排行榜：主流机场品牌、梯子服务、套餐价格与线路信息全面对比</h1>
        <p class="hero-sub">
          VPN机场TOP榜围绕主流机场、VPN 与梯子服务品牌的套餐价格、IPLC/IEPL 专线与 BGP 中转架构、流量倍率、设备并发、客户端支持（Clash / Shadowrocket / v2rayN / Stash）及 AI/流媒体适配进行持续核验与整理。我们严格区分传统系统级全局 VPN 与代理订阅服务，逐家核对官方入口、优惠码与每 GB 实际成本，不虚构跨地区自动测速排名，帮助不同预算与使用场景的用户快速比选并降低试错成本。
        </p>
        <div class="hero-meta-strip">
          <span><strong>12 家</strong> 品牌全量入库核验</span>
          <span><strong>73 篇</strong> 独立评测与技术长文</span>
          <span><strong>100%</strong> 原始官方入口与优惠码核对</span>
          <span><strong>2026-12-19</strong> 最新核验更新</span>
        </div>

        <div class="hero-capsule-tags">
          <a v-for="t in heroTags" :key="t.href" :href="t.href" class="hero-cap-tag">
            {{ t.label }}
          </a>
        </div>

        <div class="hero-cta-row">
          <a href="#ranking-section" class="btn-metal">浏览 12 家排行榜 ↓</a>
          <a href="/brands/" class="btn-silver">查看完整品牌档案</a>
        </div>
      </div>
    </section>

    <!-- 01.5 首页边缘节点推荐广告位（位于排行榜之前） -->
    <section class="top-container home-sec">
      <EdgeNovaPromotion mode="home" />
    </section>

    <!-- 02 排行榜标题区域 + 胶囊品牌快速索引 -->
    <section id="ranking-section" class="top-container home-sec">
      <div class="rank-header">
        <div class="rank-header-left">
          <h2 class="rh-title">2026 年我们持续跟踪的机场</h2>
          <p class="rh-sub">
            按照统一资料字段整理品牌线路、套餐、客户端、售后和运营记录。所有推荐信息持续更新，帮助用户根据预算和实际需求进行比较。
          </p>
          <p class="rh-meta">
            本站公开评价标准、资料来源与信息核验状态（<a href="/about/methodology">查看核验方法论</a> · <a href="/about/disclosure">商业披露</a>）。
          </p>
        </div>
        <a href="/compare/" class="btn-silver rh-compare-btn">进入对比工具 →</a>
      </div>

      <!-- 品牌快速索引胶囊 -->
      <div class="brand-index-bar" aria-label="品牌快速索引">
        <button
          v-for="b in BRANDS"
          :key="b.slug"
          type="button"
          class="index-pill"
          :class="{ 'is-featured': b.isFeatured }"
          @click="scrollToBrand(b.slug)"
        >
          <span class="ip-num">{{ String(b.rank).padStart(2, '0') }}</span>
          <span>{{ b.name }}</span>
        </button>
      </div>

      <!-- 03 双列品牌资料卡片 -->
      <div class="brand-cards-grid">
        <BrandCard
          v-for="(b, idx) in BRANDS"
          :key="b.slug"
          :brand="b"
          :index="idx"
        />
      </div>
    </section>

    <!-- 04 品牌横向对比工具 -->
    <section class="top-container home-sec">
      <div class="sec-head">
        <div>
          <h2>品牌横向对比工具</h2>
          <p class="sec-sub">自由选择 2 至 4 家品牌，核对起步价、优惠码、流量、线路、客户端与退款条款</p>
        </div>
        <a href="/compare/" class="btn-silver">展开独立对比页 →</a>
      </div>
      <CompareTool />
    </section>

    <!-- 05 专题与知识矩阵 -->
    <section class="top-container home-sec">
      <div class="sec-head">
        <div>
          <h2>VPN 推荐 · 选购指南 · 客户端 · AI · 网络知识</h2>
          <p class="sec-sub">70 篇原创深度长文覆盖协议原理、客户端实操与风控避坑</p>
        </div>
      </div>
      <div class="matrix-grid">
        <div class="matrix-card">
          <h3><a href="/recommend/">VPN 推荐与榜单</a></h3>
          <ul>
            <li><a href="/recommend/2026">2026 VPN 推荐：主流品牌全面梳理</a></li>
            <li><a href="/recommend/2027">2027 VPN 推荐：新年度选购关注点</a></li>
            <li><a href="/recommend/vpn-vs-airport">VPN 与机场订阅有什么区别</a></li>
            <li><a href="/recommend/value">性价比 VPN 怎么选：每 GB 成本平衡</a></li>
          </ul>
        </div>
        <div class="matrix-card">
          <h3><a href="/guides/">选购指南与风控</a></h3>
          <ul>
            <li><a href="/guides/first-time">第一次购买应该核对哪些内容</a></li>
            <li><a href="/guides/billing-cycle">年付与月付哪个更适合新用户</a></li>
            <li><a href="/guides/traffic-planning">流量套餐应该如何计算</a></li>
            <li><a href="/guides/refund-terms">退款条款应该怎样阅读</a></li>
          </ul>
        </div>
        <div class="matrix-card">
          <h3><a href="/clients/">客户端实用教程</a></h3>
          <ul>
            <li><a href="/clients/windows">Windows 客户端选择指南</a></li>
            <li><a href="/clients/macos">macOS 客户端设置指南</a></li>
            <li><a href="/clients/shadowrocket">Shadowrocket 订阅配置教程</a></li>
            <li><a href="/clients/clash">Clash 与传统 VPN 客户端区别</a></li>
          </ul>
        </div>
        <div class="matrix-card">
          <h3><a href="/ai/">AI 与网络知识</a></h3>
          <ul>
            <li><a href="/ai/chatgpt">ChatGPT 连接异常网络排查</a></li>
            <li><a href="/ai/claude">Claude 连接异常与网络环境</a></li>
            <li><a href="/knowledge/network-routes">IPLC / IEPL / BGP 线路详解</a></li>
            <li><a href="/knowledge/dns-leak">DNS 泄漏是如何产生的</a></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 06 最新更新与 FAQ -->
    <section class="top-container home-sec bottom-split">
      <div class="split-col">
        <div class="sec-head-sm">
          <h2>最新核验与原创更新</h2>
          <a href="/reviews/updates" class="sm-link">全部日志 →</a>
        </div>
        <ul class="updates-list">
          <li>
            <span class="upd-date">2026-12-19</span>
            <a href="/brands/edgenova/">边缘节点、速界、快狸、可信云完成官方访客接口直连核验</a>
          </li>
          <li>
            <span class="upd-date">2026-12-19</span>
            <a href="/brands/">12 家品牌官方 Logo、专享优惠码与协议资料完整入库</a>
          </li>
          <li>
            <span class="upd-date">2026-12-19</span>
            <a href="/recommend/vpn-vs-airport">原创解析：VPN 与机场订阅在隧道与分流上的技术差异</a>
          </li>
          <li>
            <span class="upd-date">2026-12-19</span>
            <a href="/knowledge/latency-vs-bandwidth">原创解析：低延迟是否一定代表高速？Ping 与吞吐量关系</a>
          </li>
        </ul>
      </div>

      <div class="split-col">
        <div class="sec-head-sm">
          <h2>常见问题解答（FAQ）</h2>
        </div>
        <div class="faq-list">
          <div v-for="(item, idx) in faqs" :key="idx" class="faq-item">
            <button type="button" class="faq-q" @click="toggleFaq(idx)">
              <span>{{ item.q }}</span>
              <span class="faq-icon">{{ openFaq === idx ? '−' : '+' }}</span>
            </button>
            <div v-show="openFaq === idx" class="faq-a">{{ item.a }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero 紧凑银白玻璃区 */
.hero-section {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
  border-bottom: 1px solid var(--border-silver);
  padding: 36px 0 32px;
}

.hero-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(64px);
  pointer-events: none;
  opacity: 0.55;
  animation: silverOrbDrift 14s ease-in-out infinite;
}

.hero-orb-1 {
  width: 340px;
  height: 340px;
  top: -120px;
  right: 8%;
  background: radial-gradient(circle, rgba(191, 195, 202, 0.45) 0%, transparent 70%);
}

.hero-orb-2 {
  width: 260px;
  height: 260px;
  bottom: -100px;
  left: 6%;
  background: radial-gradient(circle, rgba(229, 231, 235, 0.65) 0%, transparent 70%);
  animation-delay: -6s;
}

.hero-inner {
  position: relative;
  z-index: 1;
}

.hero-pill-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}

.hero-h1 {
  font-size: 2.2rem;
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin: 0 0 12px;
}

.hero-sub {
  font-size: 15px;
  line-height: 1.75;
  color: var(--text-secondary);
  max-width: 920px;
  margin: 0 0 14px;
}

.hero-meta-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 22px;
  font-size: 12.5px;
  color: var(--silver-deep);
  margin-bottom: 18px;
}

.hero-meta-strip strong {
  color: var(--text-primary);
  font-weight: 700;
}

.hero-capsule-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 22px;
}

.hero-cap-tag {
  padding: 6px 14px;
  border-radius: var(--radius-pill);
  background: var(--bg-silver-soft);
  border: 1px solid var(--border-silver);
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: transform 0.18s ease, background-color 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}

.hero-cap-tag:hover {
  transform: translateY(-1px);
  background: var(--bg-pure);
  border-color: var(--silver-metallic);
  box-shadow: 0 4px 12px rgba(17, 17, 17, 0.06);
}

.hero-cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.home-sec {
  margin-top: 40px;
}

/* 排行榜标题区域 */
.rank-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 18px;
}

.rh-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 6px;
  letter-spacing: -0.02em;
}

.rh-sub {
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: 780px;
  margin: 0 0 6px;
}

.rh-meta {
  font-size: 13px;
  color: var(--silver-deep);
  margin: 0;
}

.rh-meta a {
  color: var(--text-primary);
  text-decoration: underline;
  text-decoration-color: var(--silver-metallic);
}

.rh-compare-btn {
  flex-shrink: 0;
}

/* 品牌快速索引胶囊 */
.brand-index-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 14px 16px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  border-radius: 20px;
  box-shadow: var(--shadow-card);
  margin-bottom: 22px;
}

.index-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: var(--radius-pill);
  background: var(--bg-silver-soft);
  border: 1px solid var(--border-silver);
  color: var(--text-primary);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s ease;
}

.index-pill:hover {
  background: var(--bg-pure);
  border-color: var(--silver-metallic);
  box-shadow: 0 2px 8px rgba(17, 17, 17, 0.06);
  transform: translateY(-1px);
}

.index-pill.is-featured {
  background: var(--black-accent);
  border-color: var(--black-accent);
  color: #ffffff;
  font-weight: 600;
}

.index-pill.is-featured .ip-num {
  color: var(--silver-metallic);
}

.ip-num {
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: var(--silver-deep);
}

/* 双列品牌资料卡片网格 */
.brand-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.sec-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 16px;
}

.sec-head h2 {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 4px;
}

.sec-sub {
  font-size: 13.5px;
  color: var(--text-secondary);
  margin: 0;
}

/* 4 列知识矩阵 */
.matrix-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.matrix-card {
  padding: 18px;
  border-radius: 20px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  box-shadow: var(--shadow-card);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.matrix-card:hover {
  transform: translateY(-2px);
  border-color: var(--silver-metallic);
}

.matrix-card h3 {
  font-size: 15px;
  font-weight: 700;
  margin: 0 0 10px;
}

.matrix-card h3 a {
  color: var(--text-primary);
  text-decoration: none;
}

.matrix-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.matrix-card li {
  margin-bottom: 6px;
}

.matrix-card li a {
  font-size: 13px;
  color: var(--text-secondary);
  text-decoration: none;
  line-height: 1.5;
}

.matrix-card li a:hover {
  color: var(--black-accent);
  text-decoration: underline;
}

/* 底部更新 + FAQ */
.bottom-split {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 20px;
  align-items: start;
}

.sec-head-sm {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.sec-head-sm h2 {
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
}

.sm-link {
  font-size: 13px;
  color: var(--text-secondary);
  text-decoration: none;
}

.sm-link:hover {
  color: var(--black-accent);
}

.updates-list {
  list-style: none;
  padding: 6px 16px;
  margin: 0;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  border-radius: 20px;
  box-shadow: var(--shadow-card);
}

.updates-list li {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 11px 0;
  border-bottom: 1px solid var(--bg-silver-soft);
}

.updates-list li:last-child {
  border-bottom: none;
}

.upd-date {
  font-family: ui-monospace, monospace;
  font-size: 11.5px;
  color: var(--silver-deep);
}

.updates-list a {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-primary);
  text-decoration: none;
}

.updates-list a:hover {
  text-decoration: underline;
}

.faq-list {
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  border-radius: 20px;
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.faq-item {
  border-bottom: 1px solid var(--border-silver);
}

.faq-item:last-child {
  border-bottom: none;
}

.faq-q {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  background: var(--bg-pure);
  border: none;
  text-align: left;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  cursor: pointer;
}

.faq-q:hover {
  background: var(--bg-silver-soft);
}

.faq-icon {
  font-size: 16px;
  color: var(--silver-deep);
  flex-shrink: 0;
}

.faq-a {
  padding: 0 18px 15px;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--text-secondary);
}

@media (max-width: 1080px) {
  .matrix-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 960px) {
  .brand-cards-grid,
  .bottom-split {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 26px 0 24px;
  }
  .hero-h1 {
    font-size: 1.65rem;
  }
  .matrix-grid {
    grid-template-columns: 1fr;
  }
  .brand-index-bar {
    padding: 12px;
    border-radius: 16px;
  }
}
</style>
