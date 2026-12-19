<script setup lang="ts">
import { BRANDS } from '../../data/brands';
</script>

<template>
  <footer class="site-footer">
    <div class="top-container footer-grid">
      <div class="footer-brand">
        <div class="footer-title">VPN机场TOP榜｜vpnjichangrank.top</div>
        <p class="footer-desc">
          中文 VPN 推荐、品牌档案库、套餐横向对比与网络知识平台。坚持来源核验与信息透明，严格区分代理订阅服务与传统全局 VPN 客户端。
        </p>
        <p class="footer-disclosure">
          商业披露：本站部分品牌注册入口含商业推广参数（统一标注 <code>rel="noopener noreferrer nofollow sponsored"</code>），全站唯一主推品牌为「边缘节点」。展示顺序与客观资料透明度独立呈现。
        </p>
      </div>

      <div class="footer-col">
        <div class="footer-col-title">核心栏目</div>
        <ul>
          <li><a href="/recommend/2026">2026 VPN 推荐</a></li>
          <li><a href="/recommend/2027">2027 VPN 推荐</a></li>
          <li><a href="/ranking/">VPN 排行榜</a></li>
          <li><a href="/compare/">品牌对比工具</a></li>
          <li><a href="/guides/">选购指南</a></li>
          <li><a href="/clients/">客户端教程</a></li>
          <li><a href="/ai/">AI 使用指南</a></li>
          <li><a href="/knowledge/">网络知识库</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <div class="footer-col-title">12 家品牌档案</div>
        <ul class="footer-brands-list">
          <li v-for="b in BRANDS" :key="b.slug">
            <a :href="b.detailUrl">
              {{ b.name }}
              <span v-if="b.isFeatured" class="footer-tag">主推</span>
            </a>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <div class="footer-col-title">合规与技术</div>
        <ul>
          <li><a href="/about/disclosure">商业合作与推广披露</a></li>
          <li><a href="/about/methodology">数据核验与榜单方法论</a></li>
          <li><a href="/about/gsc-indexnow">GSC 与 IndexNow 配置</a></li>
          <li><a href="/reviews/updates">品牌资料更新日志</a></li>
          <li><a href="/sitemap.xml">Sitemap 站点地图</a></li>
          <li><a href="/rss.xml">RSS 订阅源</a></li>
        </ul>
      </div>
    </div>

    <div class="top-container footer-bottom">
      <span>© 2026 VPN机场TOP榜 (vpnjichangrank.top) · 最后核验：2026-12-19</span>
      <span>黑白银质感重构 V2.0 · 严禁伪造测速与虚假评分</span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--bg-silver-soft);
  border-top: 1px solid var(--border-silver);
  padding: 44px 0 26px;
  margin-top: 56px;
  font-size: 13.5px;
  color: var(--text-secondary);
}
.footer-grid {
  display: grid;
  grid-template-columns: 1.6fr 0.9fr 1.2fr 0.9fr;
  gap: 28px;
}
.footer-title {
  font-size: 16px;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 10px;
}
.footer-desc {
  line-height: 1.68;
  margin: 0 0 10px;
  color: var(--text-secondary);
}
.footer-disclosure {
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--silver-deep);
  margin: 0;
}
.footer-col-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 10px;
}
.footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.footer-col li {
  margin-bottom: 6px;
}
.footer-col a {
  color: var(--text-secondary);
  text-decoration: none;
}
.footer-col a:hover {
  color: var(--black-accent);
  text-decoration: underline;
}
.footer-brands-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 12px;
}
.footer-tag {
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--black-accent);
  color: #ffffff;
  margin-left: 4px;
}
.footer-bottom {
  margin-top: 28px;
  padding-top: 16px;
  border-top: 1px solid var(--border-silver);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 12.5px;
  color: var(--silver-deep);
}
@media (max-width: 900px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 600px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
