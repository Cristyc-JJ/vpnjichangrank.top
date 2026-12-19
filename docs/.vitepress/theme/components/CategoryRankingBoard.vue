<script setup lang="ts">
import { computed } from 'vue';
import { BRANDS, type BrandProfile } from '../../data/brands';
import BrandCard from './BrandCard.vue';

const props = withDefaults(
  defineProps<{
    mode?: 'all' | '2026' | '2027' | 'high-speed' | 'stable' | 'value' | 'beginner' | 'airport' | 'tizi';
    title?: string;
    subtitle?: string;
  }>(),
  {
    mode: 'all',
    title: '品牌推荐排行榜',
    subtitle: '基于统一资料字段、官方接口核验与公开条款整理的独立对比榜单。',
  }
);

const rankedBrands = computed<BrandProfile[]>(() => {
  const list = [...BRANDS];
  if (props.mode === 'value') {
    // 性价比：按起步月付价格从低到高，主推边缘节点保持首位
    return list.sort((a, b) => {
      if (a.isFeatured) return -1;
      if (b.isFeatured) return 1;
      return (a.startingMonthlyPrice ?? 99) - (b.startingMonthlyPrice ?? 99);
    });
  }
  if (props.mode === 'beginner') {
    // 新手向：优先有 ¥15-¥18 低门槛月付试错的品牌
    return list.sort((a, b) => {
      if (a.isFeatured) return -1;
      if (b.isFeatured) return 1;
      return (a.startingMonthlyPrice ?? 99) - (b.startingMonthlyPrice ?? 99);
    });
  }
  if (props.mode === 'high-speed') {
    // 高速线路向：优先 IPLC / IEPL 专线且不限速核验品牌
    return list.sort((a, b) => {
      if (a.isFeatured) return -1;
      if (b.isFeatured) return 1;
      const aScore = (a.routeType.includes('IPLC') ? 2 : 1) + (a.verificationStatus === '官方接口直连核验' ? 2 : 0);
      const bScore = (b.routeType.includes('IPLC') ? 2 : 1) + (b.verificationStatus === '官方接口直连核验' ? 2 : 0);
      return bScore - aScore;
    });
  }
  if (props.mode === 'stable') {
    // 稳定性向：优先官方接口直连核验（A级）与双入口/多站BGP冗余
    return list.sort((a, b) => {
      if (a.isFeatured) return -1;
      if (b.isFeatured) return 1;
      const aGrade = a.transparencyGrade === 'A' ? 2 : 1;
      const bGrade = b.transparencyGrade === 'A' ? 2 : 1;
      return bGrade - aGrade;
    });
  }
  return list;
});

function scrollToCard(slug: string) {
  const el = document.getElementById(`brand-${slug}`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
</script>

<template>
  <section class="crb-wrap">
    <div class="crb-head">
      <div>
        <h2 class="crb-title">{{ title }}</h2>
        <p class="crb-sub">{{ subtitle }}</p>
      </div>
      <a href="/compare/" class="btn-silver">进入对比工具 →</a>
    </div>

    <div class="crb-index">
      <button
        v-for="b in rankedBrands"
        :key="b.slug"
        type="button"
        class="crb-pill"
        :class="{ featured: b.isFeatured }"
        @click="scrollToCard(b.slug)"
      >
        <span>{{ String(b.rank).padStart(2, '0') }}</span>
        <span>{{ b.name }}</span>
      </button>
    </div>

    <div class="crb-grid">
      <BrandCard
        v-for="(b, idx) in rankedBrands"
        :key="b.slug"
        :brand="b"
        :index="idx"
      />
    </div>
  </section>
</template>

<style scoped>
.crb-wrap {
  margin: 28px 0 36px;
}
.crb-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 14px;
}
.crb-title {
  margin: 0 0 4px !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--text-primary);
}
.crb-sub {
  margin: 0;
  font-size: 13.5px;
  color: var(--text-secondary);
}
.crb-index {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 14px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  border-radius: 18px;
  margin-bottom: 18px;
}
.crb-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--bg-silver-soft);
  border: 1px solid var(--border-silver);
  color: var(--text-primary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}
.crb-pill.featured {
  background: var(--black-accent);
  border-color: var(--black-accent);
  color: #ffffff;
}
.crb-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}
@media (max-width: 960px) {
  .crb-grid {
    grid-template-columns: 1fr;
  }
}
</style>
