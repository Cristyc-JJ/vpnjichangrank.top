<script setup lang="ts">
import { computed } from 'vue';
import { applyRandomAffiliateHref, getBrandBySlug } from '../../data/brands';

const props = defineProps<{ slug: string }>();
const brand = computed(() => getBrandBySlug(props.slug));
</script>

<template>
  <div v-if="brand" class="brand-detail">
    <div class="bd-hero">
      <div class="bd-hero-left">
        <div class="bd-logo-box">
          <img :src="brand.logo" :alt="brand.name" class="bd-logo" />
        </div>
        <div>
          <div class="bd-badges">
            <span v-if="brand.isFeatured" class="badge-black">全站唯一主推</span>
            <span class="badge-silver">{{ brand.verificationStatus }}</span>
            <span class="badge-outline">最后核验：{{ brand.lastVerified }}</span>
          </div>
          <h1 class="bd-h1">{{ brand.name }}（{{ brand.enName }}）品牌档案与套餐详情</h1>
          <p class="bd-type">{{ brand.serviceType }}</p>
        </div>
      </div>
      <div class="bd-hero-actions">
        <a :href="brand.reviewUrl" class="btn-silver">阅读完整评测</a>
        <a
          :href="brand.affiliateUrl"
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          class="btn-metal"
          @click="applyRandomAffiliateHref($event, brand)"
          @auxclick="applyRandomAffiliateHref($event, brand)"
        >
          前往官网 ↗
        </a>
      </div>
    </div>

    <p class="bd-summary">{{ brand.summary }}</p>

    <h2>核心档案字段（完整核验记录）</h2>
    <table class="bd-table">
      <tbody>
        <tr><th>中文名称</th><td>{{ brand.name }}（{{ brand.enName }}）</td></tr>
        <tr><th>品牌定位</th><td>{{ brand.positioning }}</td></tr>
        <tr><th>服务类型</th><td>{{ brand.serviceType }}</td></tr>
        <tr><th>官方 Logo 来源</th><td>{{ brand.logoSource }}</td></tr>
        <tr><th>官网与可用域名</th><td><code>{{ brand.domain }}</code></td></tr>
        <tr><th>官方门户入口</th><td><a :href="brand.officialPortal" target="_blank" rel="noopener noreferrer nofollow">{{ brand.officialPortal }}</a></td></tr>
        <tr>
          <th>推广注册入口</th>
          <td>
            <template v-if="brand.affiliateUrls && brand.affiliateUrls.length">
              <div v-for="(url, idx) in brand.affiliateUrls" :key="url" style="margin-bottom: 4px;">
                <a :href="url" target="_blank" rel="noopener noreferrer nofollow sponsored">{{ url }}</a>
                <span v-if="idx === brand.affiliateUrls.length - 1" style="font-size: 12px; color: var(--text-secondary);">（按钮点击随机分流）</span>
              </div>
            </template>
            <a v-else :href="brand.affiliateUrl" target="_blank" rel="noopener noreferrer nofollow sponsored">{{ brand.affiliateUrl }}</a>
          </td>
        </tr>
        <tr><th>专享优惠码</th><td><strong>{{ brand.couponCode }}</strong></td></tr>
        <tr><th>每月流量与刷新规则</th><td>{{ brand.trafficResetRule }}</td></tr>
        <tr><th>流量倍率</th><td>{{ brand.trafficMultiplier }}</td></tr>
        <tr><th>是否限速</th><td>{{ brand.speedLimit }}</td></tr>
        <tr><th>设备数量限制</th><td>{{ brand.deviceLimit }}</td></tr>
        <tr><th>线路类型</th><td>{{ brand.routeType }}</td></tr>
        <tr><th>节点地区</th><td>{{ brand.regions }}</td></tr>
        <tr><th>协议类型</th><td>{{ brand.protocols }}</td></tr>
        <tr><th>客户端支持</th><td>{{ brand.clients.join('、') }}</td></tr>
        <tr><th>AI 使用适配情况</th><td>{{ brand.aiSupport }}</td></tr>
        <tr><th>流媒体适配情况</th><td>{{ brand.streamingSupport }}</td></tr>
        <tr><th>退款条款</th><td>{{ brand.refundPolicy }}</td></tr>
        <tr><th>售后政策</th><td>{{ brand.supportPolicy }}</td></tr>
        <tr><th>最后核验日期</th><td>{{ brand.lastVerified }}</td></tr>
      </tbody>
    </table>

    <h2>套餐与价格明细</h2>
    <table class="bd-plans-table">
      <thead>
        <tr>
          <th>套餐名称</th>
          <th>每月/总流量</th>
          <th>付款周期</th>
          <th>价格说明</th>
          <th>每 GB 成本</th>
          <th>核验来源</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(p, i) in brand.plans" :key="i">
          <td>{{ p.name }}</td>
          <td>{{ p.traffic }}</td>
          <td>{{ p.billingCycle }}</td>
          <td>{{ p.priceNote }}</td>
          <td>{{ p.perGbCny || '以官网为准' }}</td>
          <td>
            <span v-if="p.verifiedSource === 'official-api'" class="badge-silver">官方接口直连</span>
            <span v-else class="badge-outline">品牌资料核验</span>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="bd-pros-cons">
      <div class="bd-box">
        <h3>优势</h3>
        <ul>
          <li v-for="(item, idx) in brand.pros" :key="idx">{{ item }}</li>
        </ul>
      </div>
      <div class="bd-box">
        <h3>需要注意</h3>
        <ul>
          <li v-for="(item, idx) in brand.cons" :key="idx">{{ item }}</li>
        </ul>
      </div>
    </div>

    <h2>资料来源与延伸阅读</h2>
    <ul>
      <li v-for="(s, idx) in brand.sources" :key="idx">{{ s }}</li>
    </ul>
    <p>
      延伸阅读：
      <a :href="brand.reviewUrl">{{ brand.name }} 完整深度评测</a> ·
      <a href="/compare/">加入品牌横向对比</a> ·
      <a href="/guides/first-time">新手购买前核对清单</a> ·
      <a href="/knowledge/network-routes">IPLC / IEPL / BGP 线路原理</a>
    </p>
  </div>
</template>

<style scoped>
.bd-hero {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 22px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f2f4 100%);
  border: 1px solid var(--border-silver);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  margin-bottom: 20px;
}
.bd-hero-left {
  display: flex;
  align-items: center;
  gap: 14px;
}
.bd-logo-box {
  width: 60px;
  height: 60px;
  border-radius: 18px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.bd-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 12px;
}
.bd-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}
.bd-h1 {
  font-size: 1.5rem !important;
  margin: 0 0 4px !important;
}
.bd-type {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0;
}
.bd-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.bd-summary {
  font-size: 15px;
  line-height: 1.72;
  color: #363840;
}
.bd-table th {
  width: 175px;
  text-align: left;
  white-space: nowrap;
}
.bd-table td {
  white-space: normal !important;
}
.bd-pros-cons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin: 20px 0;
}
.bd-box {
  padding: 18px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  border-radius: 20px;
  box-shadow: var(--shadow-card);
}
.bd-box h3 {
  margin-top: 0 !important;
}
@media (max-width: 768px) {
  .bd-pros-cons {
    grid-template-columns: 1fr;
  }
}
</style>
