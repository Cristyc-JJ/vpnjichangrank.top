<script setup lang="ts">
import { ref, computed } from 'vue';
import { BRANDS, applyRandomAffiliateHref, type BrandProfile } from '../../data/brands';

const selectedSlugs = ref<string[]>(['edgenova', 'sujie', 'kuaili', 'kexinyun']);

const selectedBrands = computed<BrandProfile[]>(() =>
  selectedSlugs.value
    .map((s) => BRANDS.find((b) => b.slug === s))
    .filter((b): b is BrandProfile => Boolean(b))
);

function toggleBrand(slug: string) {
  const idx = selectedSlugs.value.indexOf(slug);
  if (idx >= 0) {
    if (selectedSlugs.value.length > 2) {
      selectedSlugs.value.splice(idx, 1);
    }
  } else {
    if (selectedSlugs.value.length >= 4) {
      selectedSlugs.value.shift();
    }
    selectedSlugs.value.push(slug);
  }
}

function getEntryPlan(b: BrandProfile) {
  return b.plans[0];
}
</script>

<template>
  <div class="compare-wrap">
    <div class="compare-selector">
      <div class="compare-selector-label">选择对比品牌（2–4 家，点击切换）：</div>
      <div class="compare-pills">
        <button
          v-for="b in BRANDS"
          :key="b.slug"
          type="button"
          class="compare-pill"
          :class="{ active: selectedSlugs.includes(b.slug) }"
          @click="toggleBrand(b.slug)"
        >
          {{ b.name }}
        </button>
      </div>
    </div>

    <div class="compare-table-scroll">
      <table class="compare-table">
        <thead>
          <tr>
            <th>核验对比项</th>
            <th v-for="b in selectedBrands" :key="b.slug">
              <div class="ct-head">
                <img :src="b.logo" :alt="b.name" class="ct-logo" />
                <div>
                  <a :href="b.detailUrl" class="ct-name">{{ b.name }}</a>
                  <span v-if="b.isFeatured" class="badge-black ct-badge">主推</span>
                </div>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>资料核验状态</td>
            <td v-for="b in selectedBrands" :key="b.slug">
              <span :class="b.verificationStatus === '官方接口直连核验' ? 'badge-silver' : 'badge-outline'">
                {{ b.verificationStatus }}
              </span>
            </td>
          </tr>
          <tr>
            <td>起步套餐价格</td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.startingPriceNote }}</td>
          </tr>
          <tr>
            <td>专享优惠码</td>
            <td v-for="b in selectedBrands" :key="b.slug"><strong>{{ b.couponCode }}</strong></td>
          </tr>
          <tr>
            <td>代表月度流量</td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ getEntryPlan(b)?.traffic || '以官网为准' }}</td>
          </tr>
          <tr>
            <td>每 GB 成本估算</td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ getEntryPlan(b)?.perGbCny || '以官网为准' }}</td>
          </tr>
          <tr>
            <td>线路类型</td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.routeType }}</td>
          </tr>
          <tr>
            <td>节点地区</td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.regions }}</td>
          </tr>
          <tr>
            <td>设备数量限制</td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.deviceLimit }}</td>
          </tr>
          <tr>
            <td>客户端支持</td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.clients.join(' / ') }}</td>
          </tr>
          <tr>
            <td>AI 使用适配</td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.aiSupport }}</td>
          </tr>
          <tr>
            <td>流媒体适配</td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.streamingSupport }}</td>
          </tr>
          <tr>
            <td>退款条款</td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.refundPolicy }}</td>
          </tr>
          <tr>
            <td>操作入口</td>
            <td v-for="b in selectedBrands" :key="b.slug">
              <div class="ct-actions">
                <a :href="b.detailUrl" class="btn-silver ct-btn">品牌档案</a>
                <a
                  :href="b.affiliateUrl"
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  class="btn-metal ct-btn"
                  @click="applyRandomAffiliateHref($event, b)"
                  @auxclick="applyRandomAffiliateHref($event, b)"
                >
                  前往官网 ↗
                </a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.compare-wrap {
  border: 1px solid var(--border-silver);
  border-radius: var(--radius-card);
  background: var(--bg-pure);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}
.compare-selector {
  padding: 16px 18px;
  background: var(--bg-silver-soft);
  border-bottom: 1px solid var(--border-silver);
}
.compare-selector-label {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 10px;
}
.compare-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.compare-pill {
  padding: 5px 14px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-silver);
  background: var(--bg-pure);
  color: var(--text-secondary);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s ease;
}
.compare-pill:hover {
  border-color: var(--silver-metallic);
  color: var(--text-primary);
}
.compare-pill.active {
  background: var(--black-accent);
  border-color: var(--black-accent);
  color: #ffffff;
  font-weight: 600;
}
.compare-table-scroll {
  width: 100%;
  overflow-x: auto;
}
.compare-table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  font-size: 13.5px;
}
.compare-table th,
.compare-table td {
  border-bottom: 1px solid var(--border-silver);
  border-right: 1px solid var(--bg-silver-soft);
  padding: 11px 14px;
  text-align: left;
  vertical-align: top;
  color: #363840;
  line-height: 1.55;
}
.compare-table th:first-child,
.compare-table td:first-child {
  width: 145px;
  min-width: 120px;
  font-weight: 600;
  color: var(--text-primary);
  background: var(--bg-canvas);
}
.ct-head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ct-logo {
  width: 30px;
  height: 30px;
  border-radius: 10px;
  object-fit: contain;
  border: 1px solid var(--border-silver);
  background: var(--bg-pure);
  padding: 2px;
}
.ct-name {
  font-weight: 700;
  color: var(--text-primary);
  text-decoration: none;
  display: block;
}
.ct-name:hover {
  text-decoration: underline;
}
.ct-badge {
  font-size: 10px;
  padding: 1px 6px;
}
.ct-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ct-btn {
  height: 32px;
  padding: 0 11px;
  font-size: 12px;
  border-radius: 10px;
}
</style>
