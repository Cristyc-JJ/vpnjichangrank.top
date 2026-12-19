<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

interface SearchResultItem {
  url: string;
  title: string;
  excerpt: string;
}

const isOpen = ref(false);
const query = ref('');
const results = ref<SearchResultItem[]>([]);
const loading = ref(false);
const searchError = ref('');
let pagefindInstance: any = null;

async function ensurePagefind() {
  if (pagefindInstance) return pagefindInstance;
  try {
    const pfUrl = '/pagefind/pagefind.js';
    const mod = await import(/* @vite-ignore */ pfUrl);
    await mod.init();
    pagefindInstance = mod;
    return mod;
  } catch {
    return null;
  }
}

async function runSearch() {
  const q = query.value.trim();
  if (!q) {
    results.value = [];
    return;
  }
  loading.value = true;
  searchError.value = '';
  const pf = await ensurePagefind();
  if (!pf) {
    loading.value = false;
    searchError.value = '站内全文检索索引在生产构建后生效，请先通过顶部导航浏览各栏目。';
    return;
  }
  try {
    const res = await pf.search(q);
    const top = res.results.slice(0, 8);
    const loaded = await Promise.all(top.map((r: any) => r.data()));
    results.value = loaded.map((d: any) => ({
      url: d.url,
      title: d.meta?.title || d.url,
      excerpt: d.excerpt || '',
    }));
  } catch {
    searchError.value = '检索服务暂不可用。';
  } finally {
    loading.value = false;
  }
}

function openModal() {
  isOpen.value = true;
  setTimeout(() => {
    const el = document.getElementById('pf-search-input');
    el?.focus();
  }, 40);
}

function closeModal() {
  isOpen.value = false;
}

function onKeyDown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openModal();
  } else if (e.key === 'Escape' && isOpen.value) {
    closeModal();
  }
}

onMounted(() => window.addEventListener('keydown', onKeyDown));
onUnmounted(() => window.removeEventListener('keydown', onKeyDown));
</script>

<template>
  <div class="pf-trigger-wrap">
    <button type="button" class="pf-trigger-btn" @click="openModal" aria-label="站内搜索">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <span class="pf-trigger-text">搜索品牌 / 教程</span>
      <kbd class="pf-kbd">Ctrl K</kbd>
    </button>

    <Teleport to="body">
      <div v-if="isOpen" class="pf-overlay" @click.self="closeModal">
        <div class="pf-modal" role="dialog" aria-modal="true" aria-label="站内搜索">
          <div class="pf-input-row">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#747780" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="pf-search-input"
              v-model="query"
              type="search"
              placeholder="输入品牌名、VPN、IPLC、ChatGPT、Shadowrocket..."
              @input="runSearch"
            />
            <button type="button" class="pf-close" @click="closeModal">ESC</button>
          </div>

          <div class="pf-results">
            <div v-if="loading" class="pf-empty">正在检索全站文章与品牌档案...</div>
            <div v-else-if="searchError" class="pf-empty">{{ searchError }}</div>
            <div v-else-if="query && results.length === 0" class="pf-empty">
              未找到与 “{{ query }}” 相关的公开页面。
            </div>
            <div v-else-if="!query" class="pf-hints">
              <div class="pf-hint-title">常用检索入口</div>
              <div class="pf-hint-links">
                <a href="/brands/edgenova/" @click="closeModal">边缘节点档案</a>
                <a href="/ranking/" @click="closeModal">VPN 排行榜</a>
                <a href="/compare/" @click="closeModal">套餐横向对比</a>
                <a href="/recommend/vpn-vs-airport" @click="closeModal">VPN 与机场区别</a>
                <a href="/clients/clash" @click="closeModal">Clash 使用指南</a>
                <a href="/ai/chatgpt" @click="closeModal">ChatGPT 排查</a>
              </div>
            </div>
            <a
              v-for="item in results"
              :key="item.url"
              :href="item.url"
              class="pf-result-item"
              @click="closeModal"
            >
              <div class="pf-result-title">{{ item.title }}</div>
              <div class="pf-result-excerpt" v-html="item.excerpt" />
            </a>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.pf-trigger-wrap {
  display: flex;
  align-items: center;
  margin-left: 8px;
}
.pf-trigger-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px;
  border-radius: var(--radius-search);
  border: 1px solid var(--border-silver);
  background: var(--bg-silver-soft);
  color: var(--text-secondary);
  font-size: 12.5px;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}
.pf-trigger-btn:hover {
  border-color: var(--silver-metallic);
  background: var(--bg-pure);
  color: var(--text-primary);
}
.pf-kbd {
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 6px;
  background: var(--bg-pure);
  border: 1px solid var(--border-silver);
  color: var(--text-secondary);
}
@media (max-width: 1080px) {
  .pf-trigger-text,
  .pf-kbd {
    display: none;
  }
  .pf-trigger-btn {
    padding: 0 9px;
  }
}
.pf-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(21, 21, 21, 0.36);
  backdrop-filter: blur(6px);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 72px 16px 24px;
}
.pf-modal {
  width: 100%;
  max-width: 640px;
  background: rgba(255, 255, 255, 0.98);
  border: 1px solid var(--border-silver);
  border-radius: 22px;
  box-shadow: var(--shadow-glass);
  overflow: hidden;
}
.pf-input-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border-silver);
}
.pf-input-row input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 15px;
  color: var(--text-primary);
  background: transparent;
}
.pf-close {
  border: 1px solid var(--border-silver);
  background: var(--bg-silver-soft);
  color: var(--text-secondary);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 8px;
  cursor: pointer;
}
.pf-results {
  max-height: 420px;
  overflow-y: auto;
  padding: 12px 16px 18px;
}
.pf-empty {
  padding: 24px 8px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
}
.pf-hints {
  padding: 6px 2px;
}
.pf-hint-title {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}
.pf-hint-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pf-hint-links a {
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--bg-silver-soft);
  border: 1px solid var(--border-silver);
  color: var(--text-primary);
  font-size: 12.5px;
  text-decoration: none;
}
.pf-hint-links a:hover {
  background: var(--black-accent);
  color: #ffffff;
  border-color: var(--black-accent);
}
.pf-result-item {
  display: block;
  padding: 10px 12px;
  border-radius: 12px;
  text-decoration: none;
  border-bottom: 1px solid var(--bg-silver-soft);
}
.pf-result-item:hover {
  background: var(--bg-silver-soft);
}
.pf-result-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}
.pf-result-excerpt {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
}
</style>
