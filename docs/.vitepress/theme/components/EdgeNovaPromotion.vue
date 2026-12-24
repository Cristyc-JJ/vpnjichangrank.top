<script setup lang="ts">
import { computed } from 'vue';
import { BRANDS, applyRandomAffiliateHref } from '../../data/brands';

const props = withDefaults(
  defineProps<{
    mode?: 'home' | 'article' | 'inline' | 'brand';
  }>(),
  {
    mode: 'article',
  }
);

const edgeNova = computed(() => BRANDS[0]);
</script>

<template>
  <!-- 首页高级推荐模块 -->
  <section v-if="mode === 'home'" class="enp-home-card">
    <div class="enp-home-top">
      <div class="enp-brand-wrap">
        <div class="enp-logo-box">
          <img :src="edgeNova.logo" :alt="edgeNova.name" class="enp-logo" />
        </div>
        <div>
          <div class="enp-badge-row">
            <span class="badge-black">品牌推荐 / 商业推广入口</span>
            <span class="badge-silver">全站唯一主推 · 官方接口直连核验</span>
          </div>
          <h2 class="enp-home-title">边缘节点推荐</h2>
          <p class="enp-home-sub">
            了解边缘节点的品牌资料、套餐信息、线路说明与客户端支持，查看适合自己的使用方案。
          </p>
        </div>
      </div>

      <div class="enp-home-actions">
        <a :href="edgeNova.detailUrl" class="btn-silver">查看品牌详情</a>
        <a
          :href="edgeNova.affiliateUrl"
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          class="btn-metal"
          @click="applyRandomAffiliateHref($event, edgeNova)"
          @auxclick="applyRandomAffiliateHref($event, edgeNova)"
        >
          访问官方入口 ↗
        </a>
      </div>
    </div>

    <div class="enp-home-specs">
      <div><span>起步套餐：</span>{{ edgeNova.startingPriceNote }}</div>
      <div><span>线路架构：</span>{{ edgeNova.routeType }}（{{ edgeNova.trafficMultiplier.slice(0, 12) }}）</div>
      <div><span>设备限制：</span>{{ edgeNova.deviceLimit.split('（')[0] }}</div>
      <div><span>客户端支持：</span>{{ edgeNova.clients.slice(0, 4).join(' / ') }}</div>
    </div>
  </section>

  <!-- 文章主推荐卡片（位于开头摘要之后） -->
  <aside v-else-if="mode === 'article'" class="enp-article-card" aria-label="边缘节点品牌推荐">
    <div class="enp-art-left">
      <div class="enp-logo-box sm">
        <img :src="edgeNova.logo" :alt="edgeNova.name" class="enp-logo" />
      </div>
      <div>
        <div class="enp-art-label">品牌推荐 / 商业推广入口 · 非独立实测结论</div>
        <div class="enp-art-title">{{ edgeNova.name }}（{{ edgeNova.enName }}）</div>
        <div class="enp-art-desc">
          {{ edgeNova.startingPriceNote }}｜{{ edgeNova.routeType }}｜支持 Clash / Shadowrocket / v2rayN
        </div>
      </div>
    </div>
    <div class="enp-art-actions">
      <a :href="edgeNova.detailUrl" class="btn-silver enp-btn-sm">查看品牌详情</a>
      <a
        :href="edgeNova.affiliateUrl"
        target="_blank"
        rel="noopener noreferrer nofollow sponsored"
        class="btn-metal enp-btn-sm"
        @click="applyRandomAffiliateHref($event, edgeNova)"
        @auxclick="applyRandomAffiliateHref($event, edgeNova)"
      >
        访问官方入口 ↗
      </a>
    </div>
  </aside>

  <!-- 轻量文本推荐入口（用于文章中后段/结尾） -->
  <div v-else class="enp-inline-bar" aria-label="边缘节点轻量推荐入口">
    <span class="enp-inline-tag">品牌推荐 / 商业推广</span>
    <span class="enp-inline-text">
      如需查看全站唯一主推品牌 <strong>{{ edgeNova.name }}</strong> 的 10 档官方公开套餐与 8 折码 <code>xk808</code> 核验明细，可前往
      <a :href="edgeNova.detailUrl">品牌详情页</a> 或
      <a :href="edgeNova.affiliateUrl" target="_blank" rel="noopener noreferrer nofollow sponsored" @click="applyRandomAffiliateHref($event, edgeNova)" @auxclick="applyRandomAffiliateHref($event, edgeNova)">访问官方入口 ↗</a>。
    </span>
  </div>
</template>

<style scoped>
/* 首页模式 */
.enp-home-card {
  position: relative;
  padding: 22px 24px;
  border-radius: 22px;
  background: linear-gradient(180deg, #ffffff 0%, #f6f7f9 100%);
  border: 1px solid var(--silver-metallic);
  box-shadow: var(--shadow-card);
  margin-bottom: 24px;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.enp-home-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-card-hover);
}

.enp-home-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.enp-brand-wrap {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  max-width: 780px;
}

.enp-logo-box {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.enp-logo-box.sm {
  width: 44px;
  height: 44px;
  border-radius: 14px;
}

.enp-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 10px;
}

.enp-badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}

.enp-home-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 4px !important;
  border: none !important;
  padding: 0 !important;
}

.enp-home-sub {
  font-size: 13.5px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}

.enp-home-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.enp-home-specs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px 14px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--border-silver);
  font-size: 12.5px;
  color: var(--text-secondary);
}

.enp-home-specs span {
  font-weight: 600;
  color: var(--text-primary);
}

/* 文章主推荐卡片 */
.enp-article-card {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  margin: 18px 0 22px;
  border-radius: 20px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  box-shadow: var(--shadow-card);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.enp-article-card:hover {
  transform: translateY(-2px);
  border-color: var(--silver-metallic);
}

.enp-art-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1 1 360px;
}

.enp-art-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 2px;
}

.enp-art-title {
  font-size: 15.5px;
  font-weight: 800;
  color: var(--black-accent);
}

.enp-art-desc {
  font-size: 12.5px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-top: 2px;
}

.enp-art-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.enp-btn-sm {
  height: 36px;
  padding: 0 14px;
  font-size: 12.5px;
}

/* 轻量文本推荐入口 */
.enp-inline-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  padding: 12px 16px;
  margin: 20px 0;
  border-radius: 16px;
  background: var(--bg-silver-soft);
  border: 1px solid var(--border-silver);
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-primary);
}

.enp-inline-tag {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--black-accent);
  color: #ffffff;
  flex-shrink: 0;
}

.enp-inline-text a {
  color: var(--black-accent);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--silver-metallic);
}

@media (max-width: 900px) {
  .enp-home-specs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .enp-home-card {
    padding: 16px;
    border-radius: 20px;
  }
  .enp-home-specs {
    grid-template-columns: 1fr;
  }
  .enp-home-actions,
  .enp-art-actions {
    width: 100%;
  }
  .enp-home-actions a,
  .enp-art-actions a {
    flex: 1 1 auto;
  }
}
</style>
