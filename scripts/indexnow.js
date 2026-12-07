// Submits every sitemap URL to IndexNow (Bing, Yandex, etc.). Run after deploy:
//   bun run indexnow
// The key file must be live at https://scotiaperformance.com/<key>.txt (static/<key>.txt).
import { readFileSync } from 'node:fs';

const HOST = 'scotiaperformance.com';
const KEY = 'aa2e30892a8e49f6f4ce821ca48c14cf';

const urlList = [...readFileSync('static/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
	method: 'POST',
	headers: { 'Content-Type': 'application/json; charset=utf-8' },
	body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList })
});
console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URLs`);
if (!res.ok) process.exit(1);
