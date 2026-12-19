import fs from 'node:fs';
import path from 'node:path';

const docsDir = path.resolve('docs');

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vitepress' || entry.name === 'public' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function stripFrontmatter(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { fm: '', body: md };
  return { fm: m[1], body: md.slice(m[0].length) };
}

function countValidChineseChars(body) {
  let s = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/https?:\/\/[^\s)]+/g, '')
    .replace(/<\/?[a-zA-Z][^>]*>/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^[#>*\-\d.|:\s]+/gm, '');
  const zhMatches = s.match(/[\u4e00-\u9fff]/g) || [];
  return zhMatches.length;
}

const files = walk(docsDir);
const titleMap = new Map();
const paraMap = new Map();
const shortArticles = [];
const dupTitles = [];
const dupParas = [];

let articleCount = 0;

for (const f of files) {
  const rel = path.relative(docsDir, f).replace(/\\/g, '/');
  const raw = fs.readFileSync(f, 'utf8');
  const { fm, body } = stripFrontmatter(raw);
  if (fm.includes('layout: page') || fm.includes('type: hub') || rel.startsWith('about/') || rel.startsWith('brands/') || rel === 'reviews/updates.md') {
    continue;
  }
  articleCount++;
  const titleMatch = fm.match(/^title:\s*(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : rel;
  if (titleMap.has(title)) {
    dupTitles.push({ title, files: [titleMap.get(title), rel] });
  } else {
    titleMap.set(title, rel);
  }

  const zhCount = countValidChineseChars(body);
  if (zhCount < 5000) {
    shortArticles.push({ file: rel, zhCount });
  }

  const paras = body
    .split(/\r?\n\r?\n/)
    .map((p) => p.replace(/[#>*`\s]/g, '').trim())
    .filter((p) => p.length >= 80 && !p.startsWith('|'));

  for (const p of paras) {
    if (paraMap.has(p)) {
      const prev = paraMap.get(p);
      if (prev !== rel) {
        dupParas.push({ snippet: p.slice(0, 60) + '...', files: [prev, rel] });
      }
    } else {
      paraMap.set(p, rel);
    }
  }
}

const report = {
  totalDeepArticles: articleCount,
  under5000Count: shortArticles.length,
  shortArticles,
  dupTitlesCount: dupTitles.length,
  dupTitles,
  dupParasCount: dupParas.length,
  dupParas: dupParas.slice(0, 20),
};

console.log(JSON.stringify(report, null, 2));
if (shortArticles.length > 0 || dupTitles.length > 0) {
  process.exitCode = 1;
}
