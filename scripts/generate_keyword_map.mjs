import fs from 'node:fs';
import path from 'node:path';

const docsDir = path.resolve('docs');
const outDir = path.resolve('data');
fs.mkdirSync(outDir, { recursive: true });

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.vitepress' || e.name === 'public' || e.name === 'node_modules') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(full));
    else if (e.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function getTopicCluster(rel) {
  if (rel === 'index.md') return { cluster: '首页总枢纽', pillar: '/', intent: '导航与综合比选' };
  if (rel === 'ranking/index.md') return { cluster: '全站总排行榜', pillar: '/ranking/', intent: '商业比选与排名核验' };
  if (rel.startsWith('recommend/')) return { cluster: 'VPN与机场推荐榜单', pillar: '/recommend/', intent: '榜单推荐与选型对比' };
  if (rel.startsWith('brands/')) return { cluster: '12家品牌档案库', pillar: '/brands/', intent: '品牌核验与注册转化' };
  if (rel.startsWith('reviews/')) return { cluster: '品牌深度评测', pillar: '/reviews/', intent: '商业评测与套餐拆解' };
  if (rel.startsWith('compare/')) return { cluster: '品牌横向对比', pillar: '/compare/', intent: '多品牌参数横向比较' };
  if (rel.startsWith('guides/')) return { cluster: '选购指南与风控', pillar: '/guides/', intent: '购买决策与避坑' };
  if (rel.startsWith('clients/')) return { cluster: '客户端教程', pillar: '/clients/', intent: '实操配置与教程' };
  if (rel.startsWith('ai/')) return { cluster: 'AI与流媒体使用', pillar: '/ai/', intent: '问题排查与环境配置' };
  if (rel.startsWith('knowledge/')) return { cluster: '网络技术与线路知识', pillar: '/knowledge/', intent: '信息科普与故障排查' };
  return { cluster: '合规与方法论', pillar: '/about/methodology', intent: '信任背书与说明' };
}

function extractKeywords(title, rel) {
  const clean = title.replace(/[：:｜|？?！!（）()《》“”"、，,]/g, ' ').trim();
  const tokens = clean.split(/\s+/).filter((t) => t.length >= 2);
  const primary = tokens[0] || '机场与VPN推荐';
  const secondary = tokens.slice(1, 5);
  if (rel === 'index.md') {
    return { primary: '机场推荐', secondary: ['VPN 推荐', '梯子推荐', '机场排行榜', 'VPN 排行榜'] };
  }
  return { primary, secondary };
}

const records = [];
for (const f of walk(docsDir)) {
  const rel = path.relative(docsDir, f).replace(/\\/g, '/');
  const raw = fs.readFileSync(f, 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const fm = m ? m[1] : '';
  const body = m ? raw.slice(m[0].length) : raw;

  const title = (fm.match(/^title:\s*(.+)$/m)?.[1] || rel).replace(/^["']|["']$/g, '').trim();
  const description = (fm.match(/^description:\s*(.+)$/m)?.[1] || '').replace(/^["']|["']$/g, '').trim();
  const h1 = body.match(/^#\s+(.+)$/m)?.[1]?.trim() || title;

  const url = '/' + rel.replace(/index\.md$/, '').replace(/\.md$/, '');
  const { cluster, pillar, intent } = getTopicCluster(rel);
  const { primary, secondary } = extractKeywords(title, rel);

  const internalLinks = [...new Set([...body.matchAll(/\]\((\/[^)#?\s]+)/g)].map((x) => x[1]))].slice(0, 6);

  records.push({
    URL: url,
    H1: h1,
    'SEO Title': `${title}｜VPN机场TOP榜`,
    'Meta Description': description,
    主关键词: primary,
    辅助关键词: secondary,
    搜索意图: intent,
    所属专题: cluster,
    支柱页面: pillar,
    相关页面: internalLinks,
  });
}

fs.writeFileSync(path.join(outDir, 'keyword-intent-map.json'), JSON.stringify(records, null, 2), 'utf8');
console.log(`Generated data/keyword-intent-map.json with ${records.length} pages.`);
