<script setup lang="ts">
import { BRANDS, applyRandomAffiliateHref } from '../../data/brands';
</script>

<template>
  <aside class="brand-sidebar">
    <div class="sb-box sb-featured">
      <div class="sb-label">全站唯一主推</div>
      <div class="sb-brand-row">
        <div class="sb-logo-wrap">
          <img :src="BRANDS[0].logo" :alt="BRANDS[0].name" class="sb-logo" />
        </div>
        <div>
          <div class="sb-brand-name">{{ BRANDS[0].name }}</div>
          <div class="sb-brand-sub">{{ BRANDS[0].startingPriceNote }}</div>
        </div>
      </div>
      <div class="sb-actions">
        <a :href="BRANDS[0].detailUrl" class="btn-silver sb-btn">查看档案</a>
        <a
          :href="BRANDS[0].affiliateUrl"
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          class="btn-metal sb-btn"
          @click="applyRandomAffiliateHref($event, BRANDS[0])"
          @auxclick="applyRandomAffiliateHref($event, BRANDS[0])"
        >
          前往官网 ↗
        </a>
      </div>
    </div>

    <div class="sb-box">
      <div class="sb-title">12 家品牌直达</div>
      <ul class="sb-list">
        <li v-for="b in BRANDS" :key="b.slug">
          <a :href="b.detailUrl" class="sb-link">
            <span class="sb-rank">{{ String(b.rank).padStart(2, '0') }}</span>
            <span class="sb-name">{{ b.name }}</span>
            <span class="sb-price">
              {{ b.startingMonthlyPrice ? `¥${b.startingMonthlyPrice}起` : '待核实' }}
            </span>
          </a>
        </li>
      </ul>
    </div>

    <div class="sb-box">
      <div class="sb-title">相关专题与工具</div>
      <ul class="sb-nav-list">
        <li><a href="/ranking/">VPN 排行榜 (12 家)</a></li>
        <li><a href="/compare/">品牌横向对比工具</a></li>
        <li><a href="/recommend/vpn-vs-airport">VPN 与机场订阅区别</a></li>
        <li><a href="/guides/first-time">新手选购 6 项核对</a></li>
        <li><a href="/clients/">客户端教程中心</a></li>
        <li><a href="/ai/chatgpt">ChatGPT 网络排查</a></li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>
.brand-sidebar {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 16px;
}
.sb-box {
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  border-radius: var(--radius-sidebar);
  padding: 16px;
  box-shadow: var(--shadow-card);
}
.sb-featured {
  background: linear-gradient(180deg, #ffffff 0%, #f1f2f4 100%);
  border-color: var(--silver-metallic);
}
.sb-label {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  color: #ffffff;
  background: var(--black-accent);
  padding: 3px 9px;
  border-radius: 999px;
  margin-bottom: 10px;
}
.sb-brand-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}
.sb-logo-wrap {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  padding: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.sb-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 8px;
}
.sb-brand-name {
  font-size: 15px;
  font-weight: 800;
  color: var(--text-primary);
}
.sb-brand-sub {
  font-size: 11.5px;
  color: var(--text-secondary);
  line-height: 1.45;
}
.sb-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.sb-btn {
  height: 36px;
  padding: 0 10px;
  font-size: 12.5px;
}
.sb-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 10px;
}
.sb-list,
.sb-nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.sb-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 6px;
  border-radius: 10px;
  text-decoration: none;
  font-size: 13px;
  color: var(--text-primary);
  transition: background-color 0.15s ease;
}
.sb-link:hover {
  background: var(--bg-silver-soft);
}
.sb-rank {
  font-family: ui-monospace, monospace;
  font-size: 11.5px;
  color: var(--silver-deep);
  width: 24px;
}
.sb-name {
  flex: 1;
  font-weight: 500;
}
.sb-price {
  font-size: 12px;
  color: var(--text-secondary);
}
.sb-nav-list li {
  margin-bottom: 4px;
}
.sb-nav-list a {
  display: block;
  padding: 5px 8px;
  border-radius: 10px;
  font-size: 13px;
  color: var(--text-secondary);
  text-decoration: none;
}
.sb-nav-list a:hover {
  background: var(--bg-silver-soft);
  color: var(--black-accent);
}
</style>
