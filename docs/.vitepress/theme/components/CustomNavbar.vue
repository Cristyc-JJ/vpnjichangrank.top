<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vitepress';
import PagefindSearch from './PagefindSearch.vue';

interface NavSubItem {
  text: string;
  link: string;
}

interface NavItem {
  text: string;
  link?: string;
  matchPrefix?: string;
  items?: NavSubItem[];
}

const navItems: NavItem[] = [
  { text: '首页', link: '/', matchPrefix: 'EXACT_HOME' },
  {
    text: 'VPN 推荐',
    matchPrefix: '/recommend',
    items: [
      { text: 'VPN 推荐总览榜', link: '/recommend/' },
      { text: '2026 VPN 推荐榜', link: '/recommend/2026' },
      { text: '2027 VPN 推荐指南', link: '/recommend/2027' },
      { text: '高速 VPN 推荐榜', link: '/recommend/high-speed' },
      { text: '稳定 VPN 推荐榜', link: '/recommend/stable' },
      { text: '性价比 VPN 推荐榜', link: '/recommend/value' },
      { text: '新手 VPN 推荐指南', link: '/recommend/beginner/' },
      { text: '机场推荐独立榜', link: '/recommend/airport/' },
    ],
  },
  { text: 'VPN 排行榜', link: '/ranking/', matchPrefix: '/ranking' },
  {
    text: '品牌评测',
    matchPrefix: '/reviews',
    items: [
      { text: '品牌档案库 (12 家)', link: '/brands/' },
      { text: '品牌深度评测 (12 篇)', link: '/reviews/' },
      { text: '品牌使用指南', link: '/guides/first-time' },
      { text: '品牌资料更新日志', link: '/reviews/updates' },
    ],
  },
  {
    text: 'VPN 对比',
    matchPrefix: '/compare',
    items: [
      { text: '品牌横向对比工具', link: '/compare/' },
      { text: '品牌横向对比分析', link: '/compare/brands' },
      { text: '套餐价格对比', link: '/compare/pricing' },
      { text: '流量与倍率对比', link: '/compare/traffic' },
      { text: '网络线路对比', link: '/compare/routes' },
      { text: '使用场景对比', link: '/compare/scenarios' },
    ],
  },
  { text: '选购指南', link: '/guides/', matchPrefix: '/guides' },
  {
    text: '客户端教程',
    matchPrefix: '/clients',
    items: [
      { text: '客户端教程总览', link: '/clients/' },
      { text: 'Windows 客户端', link: '/clients/windows' },
      { text: 'macOS 客户端', link: '/clients/macos' },
      { text: 'iOS 客户端', link: '/clients/ios' },
      { text: 'Android 客户端', link: '/clients/android' },
      { text: 'Clash 规则与区别', link: '/clients/clash' },
      { text: 'Shadowrocket 教程', link: '/clients/shadowrocket' },
      { text: 'v2rayN 基础教程', link: '/clients/v2rayn' },
      { text: 'Stash 规则教程', link: '/clients/stash' },
    ],
  },
  {
    text: 'AI 使用指南',
    matchPrefix: '/ai',
    items: [
      { text: 'AI 使用指南总览', link: '/ai/' },
      { text: 'ChatGPT 连接排查', link: '/ai/chatgpt' },
      { text: 'Gemini 地区识别', link: '/ai/gemini' },
      { text: 'Claude 网络环境', link: '/ai/claude' },
      { text: 'Codex 开发环境', link: '/ai/codex' },
      { text: 'AI 网络连接问题', link: '/ai/region-restrictions' },
    ],
  },
  {
    text: '网络知识',
    matchPrefix: '/knowledge',
    items: [
      { text: '网络知识库总览', link: '/knowledge/' },
      { text: 'VPN 与代理原理', link: '/knowledge/vpn-tunnel' },
      { text: '网络线路 (IPLC/IEPL)', link: '/knowledge/network-routes' },
      { text: 'DNS 泄漏与解析', link: '/knowledge/dns-leak' },
      { text: 'IP 地址与出口环境', link: '/knowledge/exit-ip' },
      { text: '网络延迟与抖动', link: '/knowledge/jitter-loss' },
      { text: 'Kill Switch 安全机制', link: '/knowledge/kill-switch' },
      { text: '常见连接故障排查', link: '/knowledge/connection-failures' },
    ],
  },
];

const route = useRoute();
const openDropdown = ref<string | null>(null);
const mobileOpen = ref(false);
const mobileExpanded = ref<string | null>('VPN 推荐');
const navRef = ref<HTMLElement | null>(null);
let closeTimer: ReturnType<typeof setTimeout> | null = null;

function isActive(item: NavItem): boolean {
  const p = route.path;
  if (item.matchPrefix === 'EXACT_HOME') return p === '/' || p === '/index.html';
  if (item.matchPrefix && p.startsWith(item.matchPrefix)) return true;
  if (item.text === '品牌评测' && p.startsWith('/brands')) return true;
  return false;
}

function handleEnter(text: string) {
  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }
  openDropdown.value = text;
}

function handleLeave() {
  closeTimer = setTimeout(() => {
    openDropdown.value = null;
  }, 130);
}

function toggleDropdown(text: string) {
  openDropdown.value = openDropdown.value === text ? null : text;
}

function toggleMobile() {
  mobileOpen.value = !mobileOpen.value;
}

function closeAll() {
  openDropdown.value = null;
  mobileOpen.value = false;
}

function onDocClick(e: MouseEvent) {
  if (navRef.value && !navRef.value.contains(e.target as Node)) {
    openDropdown.value = null;
  }
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    openDropdown.value = null;
    mobileOpen.value = false;
  }
}

watch(
  () => route.path,
  () => {
    closeAll();
  }
);

watch(mobileOpen, (val) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = val ? 'hidden' : '';
  }
});

onMounted(() => {
  document.addEventListener('click', onDocClick);
  window.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  document.removeEventListener('click', onDocClick);
  window.removeEventListener('keydown', onKeyDown);
  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }
});
</script>

<template>
  <header ref="navRef" class="cn-navbar">
    <div class="cn-inner">
      <!-- 左侧：真实品牌 Logo + 站点名 -->
      <a href="/" class="cn-brand" @click="closeAll">
        <img src="/favicon.svg" alt="VPN机场TOP榜" class="cn-logo" />
        <span class="cn-brand-name">VPN机场TOP榜</span>
      </a>

      <!-- 中间：桌面端均匀分布导航 -->
      <nav class="cn-menu" aria-label="主导航">
        <template v-for="item in navItems" :key="item.text">
          <a
            v-if="item.link && !item.items"
            :href="item.link"
            class="cn-link"
            :class="{ active: isActive(item) }"
            @click="closeAll"
          >
            {{ item.text }}
          </a>

          <div
            v-else
            class="cn-dropdown-item"
            @mouseenter="handleEnter(item.text)"
            @mouseleave="handleLeave"
          >
            <button
              type="button"
              class="cn-link cn-trigger"
              :class="{ active: isActive(item), open: openDropdown === item.text }"
              :aria-expanded="openDropdown === item.text"
              @click.stop="toggleDropdown(item.text)"
            >
              <span>{{ item.text }}</span>
              <svg class="cn-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <Transition name="cn-drop">
              <div v-if="openDropdown === item.text" class="cn-dropdown-bridge">
                <div class="cn-dropdown-panel" role="menu">
                  <a
                    v-for="sub in item.items"
                    :key="sub.link"
                    :href="sub.link"
                    class="cn-sub-link"
                    :class="{ active: route.path === sub.link }"
                    role="menuitem"
                    @click="closeAll"
                  >
                    {{ sub.text }}
                  </a>
                </div>
              </div>
            </Transition>
          </div>
        </template>
      </nav>

      <!-- 右侧：搜索框 + 移动端抽屉开关 -->
      <div class="cn-right">
        <PagefindSearch />
        <button
          type="button"
          class="cn-mobile-toggle"
          :aria-expanded="mobileOpen"
          aria-label="打开导航菜单"
          @click="toggleMobile"
        >
          <svg v-if="!mobileOpen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- 手机端独立圆角菜单抽屉 -->
    <Transition name="cn-drawer">
      <div v-if="mobileOpen" class="cn-mobile-drawer">
        <div class="cn-mobile-inner">
          <template v-for="item in navItems" :key="item.text">
            <a
              v-if="item.link && !item.items"
              :href="item.link"
              class="cn-mob-link"
              :class="{ active: isActive(item) }"
              @click="closeAll"
            >
              {{ item.text }}
            </a>
            <div v-else class="cn-mob-group">
              <button
                type="button"
                class="cn-mob-group-btn"
                :class="{ active: isActive(item) }"
                @click="mobileExpanded = mobileExpanded === item.text ? null : item.text"
              >
                <span>{{ item.text }}</span>
                <span>{{ mobileExpanded === item.text ? '−' : '+' }}</span>
              </button>
              <div v-show="mobileExpanded === item.text" class="cn-mob-sublist">
                <a
                  v-for="sub in item.items"
                  :key="sub.link"
                  :href="sub.link"
                  class="cn-mob-sublink"
                  @click="closeAll"
                >
                  {{ sub.text }}
                </a>
              </div>
            </div>
          </template>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.cn-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  z-index: 60;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(16px) saturate(150%);
  -webkit-backdrop-filter: blur(16px) saturate(150%);
  border-bottom: 1px solid var(--border-silver);
}

.cn-inner {
  max-width: 1360px;
  height: 100%;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.cn-brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  text-decoration: none;
  flex-shrink: 0;
}

.cn-logo {
  width: 28px;
  height: 28px;
  border-radius: 9px;
}

.cn-brand-name {
  font-size: 15.5px;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.cn-menu {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex: 1;
  min-width: 0;
}

.cn-dropdown-item {
  position: relative;
}

.cn-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 36px;
  padding: 0 11px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text-primary);
  text-decoration: none;
  white-space: nowrap;
  border: 1px solid transparent;
  background: transparent;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease;
}

.cn-link:hover,
.cn-link.open {
  background: var(--bg-silver-soft);
  color: var(--black-accent);
}

.cn-link.active {
  background: var(--bg-silver-soft);
  border-color: var(--border-silver);
  color: var(--black-accent);
  font-weight: 600;
}

.cn-chevron {
  transition: transform 0.18s ease;
  flex-shrink: 0;
}

.cn-link.open .cn-chevron {
  transform: rotate(180deg);
}

/* 下拉菜单：无父级裁切、含隐形悬停桥接 */
.cn-dropdown-bridge {
  position: absolute;
  top: 100%;
  left: 0;
  padding-top: 8px;
  z-index: 80;
}

.cn-dropdown-panel {
  min-width: 210px;
  padding: 6px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(16px);
  border: 1px solid var(--border-silver);
  border-radius: 16px;
  box-shadow: 0 12px 32px rgba(17, 17, 17, 0.1), 0 2px 8px rgba(17, 17, 17, 0.04);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.cn-sub-link {
  display: flex;
  align-items: center;
  height: 36px;
  padding: 0 12px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.cn-sub-link:hover,
.cn-sub-link.active {
  background: var(--bg-silver-soft);
  color: var(--black-accent);
  font-weight: 600;
}

.cn-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.cn-mobile-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  border: 1px solid var(--border-silver);
  background: var(--bg-pure);
  color: var(--text-primary);
  cursor: pointer;
}

/* 下拉动画 */
.cn-drop-enter-active,
.cn-drop-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}
.cn-drop-enter-from,
.cn-drop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

/* 手机端独立菜单抽屉 */
.cn-mobile-drawer {
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(250, 250, 250, 0.98);
  backdrop-filter: blur(18px);
  overflow-y: auto;
  padding: 16px;
  z-index: 59;
}

.cn-mobile-inner {
  max-width: 560px;
  margin: 0 auto;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  border-radius: 22px;
  padding: 12px;
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cn-mob-link,
.cn-mob-group-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 14px;
  border-radius: 14px;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: none;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
}

.cn-mob-link.active,
.cn-mob-group-btn.active {
  background: var(--bg-silver-soft);
}

.cn-mob-sublist {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 8px 8px 16px;
}

.cn-mob-sublink {
  padding: 8px 12px;
  border-radius: 10px;
  font-size: 13.5px;
  color: var(--text-secondary);
  text-decoration: none;
}

.cn-mob-sublink:hover {
  background: var(--bg-silver-soft);
  color: var(--black-accent);
}

@media (max-width: 1180px) {
  .cn-menu {
    display: none;
  }
  .cn-mobile-toggle {
    display: inline-flex;
  }
}

@media (max-width: 768px) {
  .cn-inner {
    padding: 0 14px;
  }
}
</style>
