<script setup lang="ts">
import { ref, computed } from 'vue';
import { applyRandomAffiliateHref, type BrandProfile } from '../../data/brands';

const props = defineProps<{
  brand: BrandProfile;
  index?: number;
}>();

const cardEl = ref<HTMLElement | null>(null);
const mouseX = ref('50%');
const mouseY = ref('0%');

function onPointerMove(e: MouseEvent) {
  if (!cardEl.value) return;
  const rect = cardEl.value.getBoundingClientRect();
  mouseX.value = `${Math.round(e.clientX - rect.left)}px`;
  mouseY.value = `${Math.round(e.clientY - rect.top)}px`;
}

const planTypesLabel = computed(() => {
  const cycles = props.brand.plans.map((p) => p.billingCycle).join(' ');
  const parts: string[] = [];
  if (cycles.includes('月付')) parts.push('月付');
  if (cycles.includes('年付')) parts.push('年付');
  if (cycles.includes('一次性')) parts.push('不限时');
  return parts.length ? parts.join(' / ') : '月付周期';
});

const entryTraffic = computed(() => {
  return props.brand.plans[0]?.traffic || '以官网为准';
});

const shortDevice = computed(() => {
  if (props.brand.deviceLimit.includes('不限')) return '不限设备数';
  if (props.brand.deviceLimit.includes('多终端')) return '支持多端共享';
  return '全平台客户端';
});

const shortAi = computed(() => {
  if (props.brand.aiSupport.includes('ChatGPT') || props.brand.aiSupport.includes('AI')) {
    return '支持常规 AI 访问';
  }
  return '常规节点可用';
});

const shortStreaming = computed(() => {
  if (props.brand.streamingSupport.includes('4K') || props.brand.streamingSupport.includes('8K')) {
    return '支持 4K 流媒体';
  }
  return '支持常见流媒体';
});

const shortRefund = computed(() => {
  if (props.brand.refundPolicy.includes('明确不退款')) return '明确不退款（先月付）';
  if (props.brand.refundPolicy.includes('无免费试用')) return '无免费试用（建议月付）';
  return '以官网条款为准';
});
</script>

<template>
  <article
    :id="`brand-${brand.slug}`"
    ref="cardEl"
    class="bc-card"
    :class="{ 'is-featured': brand.isFeatured }"
    :style="{
      '--mx': mouseX,
      '--my': mouseY,
      animationDelay: `${Math.min((index || 0) * 45, 360)}ms`,
    }"
    @mousemove="onPointerMove"
  >
    <!-- 顶部：排名 + Logo + 品牌名称 + 黑色圆润评分徽章 -->
    <div class="bc-top">
      <div class="bc-identity">
        <span class="bc-rank">{{ String(brand.rank).padStart(2, '0') }}</span>
        <div class="bc-logo-box">
          <img :src="brand.logo" :alt="brand.name" class="bc-logo" loading="lazy" />
        </div>
        <div class="bc-title-wrap">
          <div class="bc-name-row">
            <a :href="brand.detailUrl" class="bc-name">{{ brand.name }}</a>
            <span class="bc-en">{{ brand.enName }}</span>
          </div>
          <div class="bc-pos">{{ brand.positioning }}</div>
        </div>
      </div>

      <div class="bc-score-badge" :title="`信息核验状态：${brand.verificationStatus}`">
        <span class="bc-score-grade">{{ brand.transparencyGrade }} 级</span>
        <span class="bc-score-sub">
          {{ brand.verificationStatus === '官方接口直连核验' ? '官方直连' : '完整核验' }}
        </span>
      </div>
    </div>

    <!-- 品牌标签：灰/银/黑胶囊 -->
    <div class="bc-tags">
      <span v-if="brand.isFeatured" class="bc-tag bc-tag-dark">全站唯一主推</span>
      <span v-else class="bc-tag">正常运营收录</span>
      <span class="bc-tag">{{ brand.routeType }}</span>
      <span class="bc-tag">{{ planTypesLabel }}</span>
      <span class="bc-tag">{{ brand.clients.slice(0, 3).join(' / ') }}</span>
    </div>

    <!-- 品牌简介 -->
    <p class="bc-summary">{{ brand.summary }}</p>

    <!-- 六项参数网格 -->
    <div class="bc-metrics">
      <div class="bc-metric">
        <span class="bc-m-label">起步价</span>
        <strong class="bc-m-val">
          {{ brand.startingMonthlyPrice ? `¥${brand.startingMonthlyPrice}/月起` : '以官网为准' }}
        </strong>
        <span class="bc-m-sub">{{ brand.couponCode }}</span>
      </div>
      <div class="bc-metric">
        <span class="bc-m-label">月流量</span>
        <strong class="bc-m-val">{{ entryTraffic }}</strong>
        <span class="bc-m-sub">{{ brand.trafficMultiplier.slice(0, 14) }}</span>
      </div>
      <div class="bc-metric">
        <span class="bc-m-label">设备</span>
        <strong class="bc-m-val">{{ shortDevice }}</strong>
        <span class="bc-m-sub">{{ brand.protocols }}</span>
      </div>
      <div class="bc-metric">
        <span class="bc-m-label">AI 适配</span>
        <strong class="bc-m-val">{{ shortAi }}</strong>
        <span class="bc-m-sub">需配合洁净节点</span>
      </div>
      <div class="bc-metric">
        <span class="bc-m-label">流媒体</span>
        <strong class="bc-m-val">{{ shortStreaming }}</strong>
        <span class="bc-m-sub">{{ brand.regions.split('（')[0] }}</span>
      </div>
      <div class="bc-metric">
        <span class="bc-m-label">退款</span>
        <strong class="bc-m-val">{{ shortRefund }}</strong>
        <span class="bc-m-sub">建议月付起步验证</span>
      </div>
    </div>

    <!-- 优势与注意事项（双栏简洁线性列表） -->
    <div class="bc-pros-cons">
      <div class="bc-pc-col">
        <div class="bc-pc-title">优势</div>
        <ul>
          <li v-for="(p, i) in brand.pros.slice(0, 2)" :key="i">{{ p }}</li>
        </ul>
      </div>
      <div class="bc-pc-col">
        <div class="bc-pc-title">需要注意</div>
        <ul>
          <li v-for="(c, i) in brand.cons.slice(0, 2)" :key="i">{{ c }}</li>
        </ul>
      </div>
    </div>

    <!-- 底部操作入口 + 真实更新时间 -->
    <div class="bc-footer">
      <div class="bc-actions">
        <a
          :href="brand.affiliateUrl"
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          class="btn-metal bc-btn-main"
          @click="applyRandomAffiliateHref($event, brand)"
          @auxclick="applyRandomAffiliateHref($event, brand)"
        >
          前往官网 ↗
        </a>
        <a :href="brand.reviewUrl" class="btn-silver bc-btn-sub">阅读完整评测</a>
        <a :href="brand.detailUrl" class="btn-silver bc-btn-sub">查看档案</a>
      </div>
      <span class="bc-updated">更新: {{ brand.lastVerified }}</span>
    </div>
  </article>
</template>

<style scoped>
.bc-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px;
  border-radius: var(--radius-card);
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  box-shadow: var(--shadow-card), inset 0 1px 0 rgba(255, 255, 255, 0.9);
  overflow: hidden;
  animation: fadeSlideUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

/* 指针追踪局部银色镜面高光 */
.bc-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(
    420px circle at var(--mx) var(--my),
    rgba(191, 195, 202, 0.16),
    transparent 60%
  );
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}

.bc-card:hover {
  transform: translateY(-3px);
  border-color: var(--silver-metallic);
  box-shadow: var(--shadow-card-hover), inset 0 1px 0 rgba(255, 255, 255, 1);
}

.bc-card:hover::before {
  opacity: 1;
}

.bc-card.is-featured {
  background: linear-gradient(180deg, #ffffff 0%, #f6f7f9 100%);
  border-color: var(--silver-metallic);
}

.bc-top {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.bc-identity {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
}

.bc-rank {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13px;
  font-weight: 700;
  color: var(--silver-deep);
  background: var(--bg-silver-soft);
  border: 1px solid var(--border-silver);
  border-radius: 10px;
  padding: 4px 8px;
  flex-shrink: 0;
}

.bc-logo-box {
  position: relative;
  width: 46px;
  height: 46px;
  border-radius: var(--radius-logo);
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 2px 6px rgba(17, 17, 17, 0.04);
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

.bc-logo-box::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.45) 0%, transparent 55%);
  pointer-events: none;
}

.bc-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 10px;
}

.bc-title-wrap {
  min-width: 0;
}

.bc-name-row {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px;
}

.bc-name {
  font-size: 17px;
  font-weight: 800;
  color: var(--text-primary);
  text-decoration: none;
  letter-spacing: -0.01em;
}

.bc-name:hover {
  text-decoration: underline;
}

.bc-en {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
}

.bc-pos {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 310px;
}

.bc-score-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 5px 11px;
  border-radius: var(--radius-badge);
  background: linear-gradient(145deg, #111111 0%, #2b2e35 100%);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 3px 10px rgba(17, 17, 17, 0.14);
  flex-shrink: 0;
}

.bc-score-grade {
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1.2;
}

.bc-score-sub {
  font-size: 10.5px;
  color: var(--silver-metallic);
  line-height: 1.2;
}

.bc-tags {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.bc-tag {
  font-size: 11.5px;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  background: var(--bg-silver-soft);
  color: var(--text-primary);
  border: 1px solid var(--border-silver);
}

.bc-tag-dark {
  background: var(--black-accent);
  color: #ffffff;
  border-color: var(--black-accent);
  font-weight: 600;
}

.bc-summary {
  position: relative;
  z-index: 1;
  font-size: 13.5px;
  line-height: 1.65;
  color: #3a3d45;
  margin: 0;
}

.bc-metrics {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 12px;
  padding: 12px 14px;
  border-radius: 16px;
  background: var(--bg-canvas);
  border: 1px solid var(--border-silver);
}

.bc-metric {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.bc-m-label {
  font-size: 11px;
  color: var(--text-secondary);
  font-weight: 500;
}

.bc-m-val {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bc-m-sub {
  font-size: 11px;
  color: var(--silver-deep);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bc-pros-cons {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding-top: 4px;
}

.bc-pc-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 5px;
}

.bc-pc-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.bc-pc-col li {
  position: relative;
  padding-left: 11px;
  font-size: 12px;
  line-height: 1.55;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.bc-pc-col li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 7px;
  width: 4px;
  height: 4px;
  border-radius: 999px;
  background: var(--silver-deep);
}

.bc-footer {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid var(--border-silver);
  margin-top: auto;
}

.bc-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.bc-btn-main,
.bc-btn-sub {
  height: 36px;
  padding: 0 13px;
  font-size: 12.5px;
}

.bc-updated {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .bc-card {
    padding: 16px;
    border-radius: 20px;
  }
  .bc-pos {
    max-width: 190px;
  }
  .bc-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .bc-pros-cons {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  .bc-actions {
    width: 100%;
  }
  .bc-btn-main,
  .bc-btn-sub {
    flex: 1 1 auto;
    height: 40px;
  }
}
</style>
