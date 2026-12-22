// Generates out/sitemap.xml and out/robots.txt after `next build`.
// Pages are discovered from the exported HTML files, so new pages are included automatically.
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'out');
const EXCLUDE = new Set(['admin', '404', '_next', 'static']);

const site = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'content', 'settings', 'site.json'), 'utf8'),
);
const base = (site.url || '').replace(/\/+$/, '');
if (!base) {
  console.warn('sitemap: "url" is empty in content/settings/site.json, skipping sitemap generation.');
  process.exit(0);
}
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// "" for the home page, otherwise "about/", "blog/", "blog/<post>/", ...
const routes = [''];
const walk = (dir, prefix) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || (!prefix && EXCLUDE.has(entry.name))) continue;
    const route = `${prefix}${encodeURIComponent(entry.name)}/`;
    if (fs.existsSync(path.join(dir, entry.name, 'index.html'))) routes.push(route);
    walk(path.join(dir, entry.name), route);
  }
};
walk(OUT, '');

const lastmod = new Date().toISOString().slice(0, 10);
const urls = routes
  .map((r) => `  <url>\n    <loc>${base}${basePath}/${r}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
  .join('\n');

fs.writeFileSync(
  path.join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
fs.writeFileSync(
  path.join(OUT, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${base}${basePath}/sitemap.xml\n`,
);
console.log(`sitemap: wrote ${routes.length} URLs to out/sitemap.xml`);
