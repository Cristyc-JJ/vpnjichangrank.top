<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS } from '../../data/brands';
import BrandCard from './BrandCard.vue';

const filterVerify = ref<'all' | 'api' | 'ref'>('all');
const filterCycle = ref<'all' | 'trial' | 'onetime'>('all');

const filteredBrands = computed(() => {
  return BRANDS.filter((b) => {
    if (filterVerify.value === 'api' && b.verificationStatus !== '官方接口直连核验') return false;
    if (filterVerify.value === 'ref' && b.verificationStatus === '官方接口直连核验') return false;
    if (filterCycle.value === 'trial' && (b.startingMonthlyPrice === null || b.startingMonthlyPrice > 20)) return false;
    if (
      filterCycle.value === 'onetime' &&
      !b.plans.some((p) => p.billingCycle.includes('一次性'))
    ) {
      return false;
    }
    return true;
  });
});
</script>

<template>
  <div class="ranking-page top-container">
    <div class="ranking-header">
      <div class="rh-badges">
        <span class="badge-black">独立评价框架</span>
        <span class="badge-silver">2026-12-19 核验</span>
      </div>
      <h1>2026-2027 VPN 与机场排行榜：12 家品牌资料、套餐价格和线路信息全面对照</h1>
      <p>
        本排行榜基于“套餐透明度、流量规则、线路信息透明度、客户端支持、售后与退款条款、信息可核验程度”六项框架整理。没有足够证据的指标明确标注“以官网为准”，绝不把线路宣传当成实测成绩，也不虚构 9.9 分。
      </p>
    </div>

    <div class="framework-grid">
      <div class="fw-item"><strong>1. 套餐透明度</strong><span>是否公开访客可查的周期与价格明细</span></div>
      <div class="fw-item"><strong>2. 流量规则</strong><span>重置周期、倍率与不限时规则清晰度</span></div>
      <div class="fw-item"><strong>3. 线路透明度</strong><span>专线/中转架构说明与实际可核验程度</span></div>
      <div class="fw-item"><strong>4. 客户端支持</strong><span>Clash / Shadowrocket / v2rayN / Stash 兼容</span></div>
      <div class="fw-item"><strong>5. 售后与退款</strong><span>是否披露书面退款条款与工单入口</span></div>
      <div class="fw-item"><strong>6. 信息可核验度</strong><span>官方接口直连 vs 完整品牌资料核验</span></div>
    </div>

    <div class="filter-bar">
      <div class="filter-group">
        <span class="fg-label">核验层级：</span>
        <button type="button" :class="{ active: filterVerify === 'all' }" @click="filterVerify = 'all'">全部 (12)</button>
        <button type="button" :class="{ active: filterVerify === 'api' }" @click="filterVerify = 'api'">官方接口直连 (4)</button>
        <button type="button" :class="{ active: filterVerify === 'ref' }" @click="filterVerify = 'ref'">官方门户+完整核验 (8)</button>
      </div>
      <div class="filter-group">
        <span class="fg-label">套餐特征：</span>
        <button type="button" :class="{ active: filterCycle === 'all' }" @click="filterCycle = 'all'">不限</button>
        <button type="button" :class="{ active: filterCycle === 'trial' }" @click="filterCycle = 'trial'">¥20 内月付起步</button>
        <button type="button" :class="{ active: filterCycle === 'onetime' }" @click="filterCycle = 'onetime'">含不限时流量包</button>
      </div>
    </div>

    <div class="ranking-cards-grid">
      <BrandCard
        v-for="(b, idx) in filteredBrands"
        :key="b.slug"
        :brand="b"
        :index="idx"
      />
    </div>
  </div>
</template>

<style scoped>
.ranking-page {
  padding-top: 30px;
}
.ranking-header {
  margin-bottom: 22px;
}
.rh-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.ranking-header h1 {
  font-size: 1.85rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 8px;
  letter-spacing: -0.02em;
}
.ranking-header p {
  font-size: 14.5px;
  line-height: 1.68;
  color: var(--text-secondary);
  max-width: 900px;
  margin: 0;
}
.framework-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 20px;
}
.fw-item {
  padding: 14px 16px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  border-radius: 18px;
  box-shadow: var(--shadow-card);
  font-size: 13px;
}
.fw-item strong {
  display: block;
  color: var(--text-primary);
  margin-bottom: 3px;
}
.fw-item span {
  color: var(--text-secondary);
  font-size: 12.5px;
}
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 14px 24px;
  padding: 14px 18px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  border-radius: 20px;
  box-shadow: var(--shadow-card);
  margin-bottom: 22px;
}
.filter-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
.fg-label {
  font-weight: 700;
  color: var(--text-primary);
}
.filter-group button {
  padding: 5px 13px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-silver);
  background: var(--bg-silver-soft);
  color: var(--text-secondary);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s ease;
}
.filter-group button:hover {
  border-color: var(--silver-metallic);
  color: var(--text-primary);
}
.filter-group button.active {
  background: var(--black-accent);
  border-color: var(--black-accent);
  color: #ffffff;
  font-weight: 600;
}
.ranking-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}
@media (max-width: 960px) {
  .ranking-cards-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 768px) {
  .framework-grid {
    grid-template-columns: 1fr;
  }
  .filter-bar {
    padding: 12px 14px;
    border-radius: 16px;
  }
}
</style>
