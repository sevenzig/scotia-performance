// Generates static/sitemap.xml. <lastmod> is the last git commit date of the files that
// render each route (today if they have uncommitted changes). Falls back to the existing
// lastmod when git is unavailable (e.g. Docker build without .git).
// changefreq/priority are intentionally omitted (ignored by Google).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const BASE = 'https://scotiaperformance.com';
const OUT = 'static/sitemap.xml';
const SHARED = ['src/lib/data/companyInfo.ts', 'src/routes/+layout.svelte'];
const CITY = ['src/lib/components/CityLandingPage.svelte', 'src/lib/data/cities.ts'];

const routes = [
	['/', ['src/routes/+page.svelte']],
	['/services', ['src/routes/services/+page.svelte']],
	['/services/performance', ['src/routes/services/performance/+page.svelte']],
	['/services/repair', ['src/routes/services/repair/+page.svelte', 'src/lib/data/repairService.ts']],
	['/services/ac-replacement', ['src/routes/services/ac-replacement/+page.svelte', 'src/lib/data/repairService.ts']],
	['/services/maintenance', ['src/routes/services/maintenance/+page.svelte']],
	['/services/tires-wheels', ['src/routes/services/tires-wheels/+page.svelte']],
	['/about', ['src/routes/about/+page.svelte']],
	['/directions', ['src/routes/directions/+page.svelte']],
	...['scotia', 'schenectady', 'rotterdam', 'glenville', 'east-glenville'].map((s) => [
		`/auto-repair-${s}-ny`,
		[`src/routes/auto-repair-${s}-ny/+page.svelte`, ...CITY]
	])
];

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const today = new Date().toISOString().slice(0, 10);

let hasGit = true;
try {
	git('rev-parse', '--git-dir');
} catch {
	hasGit = false;
}

let previous = {};
try {
	for (const m of readFileSync(OUT, 'utf8').matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
		previous[m[1]] = m[2];
	}
} catch {}

function lastmod(loc, files) {
	if (!hasGit) return previous[loc] ?? today;
	const paths = [...files, ...SHARED];
	if (git('status', '--porcelain', '--', ...paths)) return today;
	return git('log', '-1', '--format=%cs', '--', ...paths) || previous[loc] || today;
}

const urls = routes
	.map(([path, files]) => {
		const loc = `${BASE}${path}`;
		return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod(loc, files)}</lastmod>\n  </url>`;
	})
	.join('\n');

writeFileSync(OUT, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`Wrote ${OUT} (${routes.length} URLs)`);
