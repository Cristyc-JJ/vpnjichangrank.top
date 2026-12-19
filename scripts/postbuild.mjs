import fs from 'node:fs';
import path from 'node:path';

const docsDir = path.resolve('docs');
const distDir = path.resolve('docs/.vitepress/dist');
const SITE_URL = 'https://vpnjichangrank.top';

function walkMd(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vitepress' || entry.name === 'public' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkMd(full));
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const files = walkMd(docsDir);
const items = [];

for (const f of files) {
  const rel = path.relative(docsDir, f).replace(/\\/g, '/');
  if (rel === 'index.md' || rel.startsWith('about/')) continue;
  const raw = fs.readFileSync(f, 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) continue;
  const fm = m[1];
  if (fm.includes('type: hub') || fm.includes('layout: page')) continue;
  const title = fm.match(/^title:\s*(.+)$/m)?.[1]?.trim() || rel;
  const desc = fm.match(/^description:\s*(.+)$/m)?.[1]?.trim() || '';
  const urlPath = '/' + rel.replace(/index\.md$/, '').replace(/\.md$/, '');
  items.push({ title, desc, link: `${SITE_URL}${urlPath}` });
}

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>VPN机场TOP榜</title>
    <link>${SITE_URL}/</link>
    <description>中文 VPN 推荐、品牌档案、套餐对比与网络知识平台</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items
  .slice(0, 50)
  .map(
    (it) => `    <item>
      <title>${escapeXml(it.title)}</title>
      <link>${escapeXml(it.link)}</link>
      <guid>${escapeXml(it.link)}</guid>
      <description>${escapeXml(it.desc)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(distDir, 'rss.xml'), rss, 'utf8');
console.log(`Generated rss.xml with ${Math.min(items.length, 50)} items.`);
