import fs from 'node:fs';
import path from 'node:path';

const HOST = 'vpnjichangrank.top';
const KEY = '5a9d3e21220440169796574a43993cff';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_LOCAL = path.resolve('docs/.vitepress/dist/sitemap.xml');
const KEYWORD_MAP = path.resolve('data/keyword-intent-map.json');

function getUrls() {
  if (fs.existsSync(SITEMAP_LOCAL)) {
    const xml = fs.readFileSync(SITEMAP_LOCAL, 'utf8');
    const urls = [...xml.matchAll(/<loc>(https:\/\/vpnjichangrank\.top[^<]*)<\/loc>/g)].map((m) => m[1]);
    if (urls.length > 0) return urls;
  }
  if (fs.existsSync(KEYWORD_MAP)) {
    const items = JSON.parse(fs.readFileSync(KEYWORD_MAP, 'utf8'));
    return items.map((it) => `https://${HOST}${it.URL}`);
  }
  return [`https://${HOST}/`, `https://${HOST}/ranking/`];
}

async function main() {
  const urlList = getUrls();
  console.log(`Prepared ${urlList.length} URLs for IndexNow.`);

  // Verify live key file before submitting
  try {
    const keyRes = await fetch(KEY_LOCATION, { signal: AbortSignal.timeout(10000) });
    const keyText = (await keyRes.text()).trim();
    if (!keyRes.ok || keyText !== KEY) {
      console.log(
        JSON.stringify({
          submitted: false,
          reason: 'Live key file is not yet accessible or mismatched on production domain.',
          keyLocation: KEY_LOCATION,
          status: keyRes.status,
        })
      );
      process.exitCode = 1;
      return;
    }
  } catch (e) {
    console.log(
      JSON.stringify({
        submitted: false,
        reason: `Cannot reach ${KEY_LOCATION}: ${e.message}`,
      })
    );
    process.exitCode = 1;
    return;
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
  const body = await res.text();
  console.log(
    JSON.stringify({
      submitted: res.ok,
      httpStatus: res.status,
      urlCount: urlList.length,
      response: body,
    })
  );
  if (!res.ok) process.exitCode = 1;
}

main();
