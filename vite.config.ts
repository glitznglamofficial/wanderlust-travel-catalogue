import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

const PLACEHOLDER_ORIGIN = 'https://wanderlust.travel';

interface PrerenderRouteMeta {
  path: string;
  outputFile: string;
  title: string;
  description: string;
  keywords: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  author: string;
  breadcrumbName: string;
  parentBreadcrumb?: { name: string; path: string };
}

const PRERENDER_ROUTES: PrerenderRouteMeta[] = [
  {
    path: '/destinations',
    outputFile: 'destinations.html',
    title: 'Explore Luxury Destinations Worldwide | WANDERLUST Atlas',
    description:
      'Browse our curated world atlas of Switzerland, Bali, Dubai, Maldives, Japan, and Italy. Filter by terrain, peak travel season, coordinates, and starting rates.',
    keywords:
      'explore destinations, world travel atlas, best time to visit Switzerland, Bali peak season, Maldives best months, Kyoto travel season, Amalfi Coast guide',
    ogType: 'website',
    ogImage: '/src/assets/images/zermatt_matterhorn_1797899403878.jpg',
    ogImageAlt:
      'Matterhorn peak with coral alpenglow mirrored in a calm alpine lake with wildflowers in Zermatt, Switzerland',
    author: 'WANDERLUST',
    breadcrumbName: 'Explore Destinations',
  },
  {
    path: '/packages',
    outputFile: 'packages.html',
    title: 'All-Inclusive Luxury Travel Packages 2027 | WANDERLUST',
    description:
      'Compare all-inclusive luxury travel packages for Maldives, Switzerland, Bali, and Japan. Private transfers, boutique villas, and 24-hour bespoke proposals.',
    keywords:
      'luxury travel packages, all inclusive honeymoon packages, Maldives villa package, Swiss Glacier Express tour, Bali private yacht package, Kyoto Fuji luxury tour',
    ogType: 'website',
    ogImage: '/src/assets/images/maldives_overwater_1797899403148.jpg',
    ogImageAlt:
      'Overwater villas with wooden walkway and plunge pools above a turquoise Maldives lagoon at sunset',
    author: 'WANDERLUST',
    breadcrumbName: 'Travel Packages',
  },
  {
    path: '/stories',
    outputFile: 'stories.html',
    title: 'Travel Journal & Field Dispatches Worldwide | WANDERLUST',
    description:
      'Read long-form travel guides and field dispatches from Switzerland, Bali, and Japan. Practical dawn routes, architectural stays, and dining notes from editors.',
    keywords:
      'travel journal, luxury travel blog, field dispatches, Zermatt itinerary, Ubud morning rituals, Kyoto and Mount Fuji guide, slow travel stories',
    ogType: 'website',
    ogImage: '/src/assets/images/kyoto_fuji_dusk_1797899402073.jpg',
    ogImageAlt:
      'Tiered wooden Kyoto pagoda framed by spring cherry blossoms and glowing paper lanterns with Mount Fuji at twilight',
    author: 'WANDERLUST',
    breadcrumbName: 'Travel Journal',
  },
  {
    path: '/stories/zermatt',
    outputFile: 'stories/zermatt.html',
    title: 'Zermatt Travel Guide: Matterhorn & Alps | WANDERLUST',
    description:
      'Read our Zermatt travel guide covering early Gornergrat train rides, windless Riffelsee reflections, Findeln mountain kitchens, and alpine thermal pools.',
    keywords:
      'Zermatt travel guide, Matterhorn sunrise viewpoint, Gornergrat cogwheel railway, Riffelsee reflection timing, Findeln restaurants, Switzerland alpine itinerary',
    ogType: 'article',
    ogImage: '/src/assets/images/zermatt_matterhorn_1797899403878.jpg',
    ogImageAlt:
      'Matterhorn east face with coral alpenglow reflected in a calm alpine lake in Zermatt, Switzerland',
    author: 'Lukas Meier',
    breadcrumbName: 'Zermatt Alpine Dispatch',
    parentBreadcrumb: { name: 'Travel Journal', path: '/stories' },
  },
  {
    path: '/stories/bali',
    outputFile: 'stories/bali.html',
    title: 'Ubud & Nusa Penida Bali Field Guide | WANDERLUST Journal',
    description:
      'Explore Ubud and Nusa Penida with our Bali field guide: dawn walks along subak rice terraces, bamboo villas, sacred springs, and manta reef crossings.',
    keywords:
      'Ubud travel guide, Nusa Penida day trip, Tegallalang rice terraces sunrise, Bali bamboo villas, subak irrigation system, Manta Point snorkeling',
    ogType: 'article',
    ogImage: '/src/assets/images/ubud_bali_terraces_1797899404739.jpg',
    ogImageAlt:
      'Emerald terraced subak rice paddies and Balinese stone temple surrounded by golden morning mist in central Ubud, Bali',
    author: 'Maya Lin',
    breadcrumbName: 'Ubud & Nusa Penida Dispatch',
    parentBreadcrumb: { name: 'Travel Journal', path: '/stories' },
  },
  {
    path: '/stories/japan',
    outputFile: 'stories/japan.html',
    title: 'Kyoto & Mount Fuji Slow Travel Guide | WANDERLUST Blog',
    description:
      'Plan a slow week between Kyoto, Uji, and Mount Fuji. Discover lantern-lit Higashiyama alleys, Arashiyama bamboo groves, matcha masters, and Hakone cedar onsen.',
    keywords:
      'Kyoto and Mount Fuji itinerary, Higashiyama dusk walk, Arashiyama bamboo grove early morning, Uji matcha tea houses, Hakone private onsen ryokan, Japan slow travel',
    ogType: 'article',
    ogImage: '/src/assets/images/kyoto_fuji_dusk_1797899402073.jpg',
    ogImageAlt:
      'Kyoto wooden pagoda with cherry blossoms, glowing paper lanterns, and Mount Fuji at blue hour dusk',
    author: 'Kenji Sato',
    breadcrumbName: 'Kyoto & Fuji Dispatch',
    parentBreadcrumb: { name: 'Travel Journal', path: '/stories' },
  },
];

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function buildRouteHtml(baseHtml: string, route: PrerenderRouteMeta, siteOrigin: string): string {
  const canonicalUrl = `${siteOrigin}${route.path}`;
  const ogImageUrl = `${siteOrigin}${route.ogImage}`;
  const breadcrumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` },
    ...(route.parentBreadcrumb
      ? [
          {
            '@type': 'ListItem',
            position: 2,
            name: route.parentBreadcrumb.name,
            item: `${siteOrigin}${route.parentBreadcrumb.path}`,
          },
          { '@type': 'ListItem', position: 3, name: route.breadcrumbName, item: canonicalUrl },
        ]
      : [{ '@type': 'ListItem', position: 2, name: route.breadcrumbName, item: canonicalUrl }]),
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        '@id': `${siteOrigin}/#organization`,
        name: 'WANDERLUST',
        alternateName: 'WANDERLUST — Explore Beyond Boundaries',
        url: `${siteOrigin}/`,
        email: 'concierge@wanderlust.travel',
        telephone: '+41-44-580-24-90',
      },
      {
        '@type': 'WebSite',
        '@id': `${siteOrigin}/#website`,
        url: `${siteOrigin}/`,
        name: 'WANDERLUST',
        publisher: { '@id': `${siteOrigin}/#organization` },
        inLanguage: 'en',
      },
      {
        '@type': route.ogType === 'article' ? 'BlogPosting' : 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: route.title,
        headline: route.title,
        description: route.description,
        isPartOf: { '@id': `${siteOrigin}/#website` },
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbs,
      },
    ],
  };

  const replaceMeta = (html: string, attr: 'name' | 'property', key: string, content: string): string => {
    const pattern = new RegExp(`<meta\\s+${attr}="${key}"[\\s\\S]*?\\/>`, 'i');
    const tag = `<meta ${attr}="${key}" content="${escapeHtmlAttr(content)}" />`;
    return pattern.test(html) ? html.replace(pattern, tag) : html;
  };

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(route.title)}</title>`);
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
  );
  html = replaceMeta(html, 'name', 'description', route.description);
  html = replaceMeta(html, 'name', 'keywords', route.keywords);
  html = replaceMeta(html, 'name', 'author', route.author);
  html = replaceMeta(html, 'property', 'og:type', route.ogType);
  html = replaceMeta(html, 'property', 'og:title', route.title);
  html = replaceMeta(html, 'property', 'og:description', route.description);
  html = replaceMeta(html, 'property', 'og:url', canonicalUrl);
  html = replaceMeta(html, 'property', 'og:image', ogImageUrl);
  html = replaceMeta(html, 'property', 'og:image:alt', route.ogImageAlt);
  html = replaceMeta(html, 'name', 'twitter:title', route.title);
  html = replaceMeta(html, 'name', 'twitter:description', route.description);
  html = replaceMeta(html, 'name', 'twitter:image', ogImageUrl);
  html = replaceMeta(html, 'name', 'twitter:image:alt', route.ogImageAlt);
  html = html.replace(
    /<script\s+id="route-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="route-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  );
  return html;
}

function resolveBuildSiteOrigin(env: Record<string, string>): string {
  const raw =
    process.env.VITE_SITE_URL ||
    env.VITE_SITE_URL ||
    process.env.SITE_URL ||
    env.SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    env.VERCEL_URL ||
    '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) {
    return PLACEHOLDER_ORIGIN;
  }
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return PLACEHOLDER_ORIGIN;
  }
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteOrigin = resolveBuildSiteOrigin(env);
  const isVercelBuild = process.env.VERCEL === '1' || env.VERCEL === '1';

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Rewrites the placeholder domain in built static SEO files to the live
      // deployment origin (e.g. Vercel's VERCEL_PROJECT_PRODUCTION_URL) so
      // Google Search Console accepts every <loc> URL inside /sitemap.xml.
      // Also generates per-route HTML entry files so every URL in the sitemap
      // serves HTTP 200 with a self-referencing <link rel="canonical"> tag.
      {
        name: 'sync-site-origin',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (siteOrigin === PLACEHOLDER_ORIGIN && isVercelBuild) {
            const distSitemap = path.join(distDir, 'sitemap.xml');
            if (fs.existsSync(distSitemap)) {
              fs.unlinkSync(distSitemap);
            }
          } else if (siteOrigin !== PLACEHOLDER_ORIGIN) {
            for (const filename of ['sitemap.xml', 'robots.txt', 'index.html']) {
              const filePath = path.join(distDir, filename);
              if (!fs.existsSync(filePath)) {
                continue;
              }
              const original = fs.readFileSync(filePath, 'utf8');
              const updated = original.replaceAll(PLACEHOLDER_ORIGIN, siteOrigin);
              if (updated !== original) {
                fs.writeFileSync(filePath, updated, 'utf8');
              }
            }
          }

          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
          for (const route of PRERENDER_ROUTES) {
            const outputPath = path.join(distDir, route.outputFile);
            fs.mkdirSync(path.dirname(outputPath), {recursive: true});
            fs.writeFileSync(outputPath, buildRouteHtml(baseHtml, route, siteOrigin), 'utf8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      minify: true,
      cssMinify: true,
      sourcemap: false,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
