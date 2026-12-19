import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('docs/.vitepress/dist');
const SITE_URL = 'https://vpnjichangrank.top';

function walkHtml(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(distDir);
const issues = [];
const allRoutes = new Set();

for (const f of htmlFiles) {
  const rel = path.relative(distDir, f).replace(/\\/g, '/');
  let route = '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '');
  if (route !== '/' && route.endsWith('/')) {
    // keep trailing slash for directory indexes like /brands/edgenova/
  }
  allRoutes.add(route);
  if (route.endsWith('/')) allRoutes.add(route.slice(0, -1) || '/');
  else allRoutes.add(route + '/');
}

for (const f of htmlFiles) {
  const rel = path.relative(distDir, f).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const html = fs.readFileSync(f, 'utf8');

  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  const hasCanonical = /<link[^>]+rel=["']canonical["'][^>]+href=["']https:\/\/vpnjichangrank\.top/i.test(html);
  const hasMetaDesc = /<meta[^>]+name=["']description["'][^>]+content=["'][^"']+["']/i.test(html);
  const hasJsonLd = /<script[^>]+type=["']application\/ld\+json["'][^>]*>/i.test(html);

  if (h1Count !== 1) issues.push({ file: rel, issue: `H1 count = ${h1Count}` });
  if (!hasCanonical) issues.push({ file: rel, issue: 'Missing or invalid canonical URL' });
  if (!hasMetaDesc) issues.push({ file: rel, issue: 'Missing meta description' });
  if (!hasJsonLd) issues.push({ file: rel, issue: 'Missing JSON-LD' });

  // Check internal links
  const hrefs = [...html.matchAll(/href=["'](\/[^"'#?]+)/gi)].map((m) => m[1]);
  for (const h of hrefs) {
    if (h.startsWith('/assets/') || h.startsWith('/images/') || h.startsWith('/pagefind/') || h === '/favicon.svg' || h === '/sitemap.xml' || h === '/rss.xml' || h === '/vp-icons.css') continue;
    if (!allRoutes.has(h)) {
      issues.push({ file: rel, issue: `Broken internal link: ${h}` });
    }
  }
}

const hasSitemap = fs.existsSync(path.join(distDir, 'sitemap.xml'));
const hasRobots = fs.existsSync(path.join(distDir, 'robots.txt'));
const hasRss = fs.existsSync(path.join(distDir, 'rss.xml'));
const hasIndexNow = fs.existsSync(path.join(distDir, '5a9d3e21220440169796574a43993cff.txt'));
const hasPagefind = fs.existsSync(path.join(distDir, 'pagefind/pagefind.js'));

const summary = {
  siteUrl: SITE_URL,
  totalHtmlPages: htmlFiles.length - (fs.existsSync(path.join(distDir, '404.html')) ? 1 : 0),
  hasSitemap,
  hasRobots,
  hasRss,
  hasIndexNow,
  hasPagefind,
  issuesCount: issues.length,
  issues: issues.slice(0, 30),
};

console.log(JSON.stringify(summary, null, 2));
if (!hasSitemap || !hasRobots || !hasRss || !hasIndexNow || !hasPagefind || issues.length > 0) {
  process.exitCode = 1;
}
