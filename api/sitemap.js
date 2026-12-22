const SITEMAP_ROUTES = [
  { path: '/', lastmod: '2026-12-21', changefreq: 'weekly', priority: '1.0' },
  { path: '/destinations', lastmod: '2026-12-21', changefreq: 'weekly', priority: '0.9' },
  { path: '/packages', lastmod: '2026-12-21', changefreq: 'weekly', priority: '0.9' },
  { path: '/stories', lastmod: '2026-12-21', changefreq: 'weekly', priority: '0.8' },
  { path: '/stories/zermatt', lastmod: '2026-12-01', changefreq: 'monthly', priority: '0.8' },
  { path: '/stories/bali', lastmod: '2026-12-04', changefreq: 'monthly', priority: '0.8' },
  { path: '/stories/japan', lastmod: '2026-12-10', changefreq: 'monthly', priority: '0.8' },
];

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function resolveRequestOrigin(req) {
  const configured =
    process.env.VITE_SITE_URL ||
    process.env.SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    '';

  if (configured.trim()) {
    const cleaned = configured.trim().replace(/\/+$/, '');
    const withProtocol = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
    try {
      return new URL(withProtocol).origin;
    } catch {
      // Fall through to request host header.
    }
  }

  const forwardedHost = String(req.headers['x-forwarded-host'] || '')
    .split(',')[0]
    .trim();
  const hostHeader = String(req.headers.host || '').split(',')[0].trim();
  const rawHost = forwardedHost || hostHeader;

  if (!rawHost || !/^[a-z0-9.-]+(:\d+)?$/i.test(rawHost)) {
    return null;
  }

  const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawHost);
  const protoHeader = String(req.headers['x-forwarded-proto'] || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const protocol = isLocal && protoHeader === 'http' ? 'http' : 'https';

  return `${protocol}://${rawHost}`;
}

export default function handler(req, res) {
  const origin = resolveRequestOrigin(req);
  if (!origin) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Unable to determine sitemap host.');
    return;
  }

  const entries = SITEMAP_ROUTES.map(
    ({ path, lastmod, changefreq, priority }) => `  <url>
    <loc>${escapeXml(`${origin}${path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.end(xml);
}
