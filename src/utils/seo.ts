import { ROUTE_SEO, SITE_NAME, SITE_ORIGIN } from '../data/seoConfig';
import { DESTINATIONS, DISPATCH_STORIES, TRAVEL_PACKAGES } from '../data/wanderlustData';
import type { PageRoute } from '../types';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string): void {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function removeMeta(attr: 'name' | 'property', key: string): void {
  const el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function resolveOrigin(): string {
  if (typeof window !== 'undefined' && window.location.origin && !window.location.origin.startsWith('null')) {
    return window.location.origin;
  }
  return SITE_ORIGIN;
}

function resolveImageUrl(src: string, origin: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return `${origin}${src.startsWith('/') ? src : `/${src}`}`;
}

function buildJsonLd(route: PageRoute, canonicalUrl: string, origin: string) {
  const cfg = ROUTE_SEO[route];

  const organization = {
    '@type': 'TravelAgency',
    '@id': `${origin}/#organization`,
    name: SITE_NAME,
    alternateName: 'WANDERLUST — Explore Beyond Boundaries',
    url: `${origin}/`,
    description:
      'Luxury 3D expedition planning, architectural sanctuaries, curated travel packages, and editorial field dispatches across six continents.',
    telephone: '+41-44-580-24-90',
    email: 'concierge@wanderlust.travel',
    areaServed: ['Switzerland', 'Bali', 'Japan', 'Maldives', 'Italy', 'Dubai'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Zurich',
      addressCountry: 'CH',
    },
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: `${origin}/`,
    name: SITE_NAME,
    publisher: { '@id': `${origin}/#organization` },
    inLanguage: 'en',
  };

  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: cfg.breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${origin}${crumb.path}`,
    })),
  };

  const faqPage =
    cfg.faqs.length > 0
      ? {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: cfg.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const graph: Record<string, unknown>[] = [organization, website, breadcrumbs];

  if (route === 'home') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: cfg.title,
      description: cfg.description,
      isPartOf: { '@id': `${origin}/#website` },
      about: { '@id': `${origin}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: resolveImageUrl(cfg.ogImage, origin),
        caption: cfg.ogImageAlt,
      },
    });
  } else if (route === 'destinations') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: cfg.title,
      description: cfg.description,
      isPartOf: { '@id': `${origin}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: DESTINATIONS.map((dest, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'TouristDestination',
            name: dest.name,
            description: dest.atlasDescription,
            image: resolveImageUrl(dest.image, origin),
          },
        })),
      },
    });
  } else if (route === 'stories') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: cfg.title,
      description: cfg.description,
      isPartOf: { '@id': `${origin}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: DISPATCH_STORIES.map((story, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${origin}/stories/${story.id}`,
          name: story.title,
        })),
      },
    });
  } else if (route === 'packages') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: cfg.title,
      description: cfg.description,
      isPartOf: { '@id': `${origin}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: TRAVEL_PACKAGES.map((pkg, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'TouristTrip',
            name: pkg.title,
            description: pkg.detailedSummary,
            image: resolveImageUrl(pkg.image, origin),
            provider: { '@id': `${origin}/#organization` },
            offers: {
              '@type': 'Offer',
              price: pkg.price.replace(/[^0-9.]/g, ''),
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: `${origin}/packages`,
            },
          },
        })),
      },
    });
  } else if (cfg.article) {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      mainEntityOfPage: canonicalUrl,
      headline: cfg.title,
      description: cfg.description,
      image: [resolveImageUrl(cfg.ogImage, origin)],
      datePublished: cfg.article.datePublished,
      dateModified: cfg.article.dateModified,
      articleSection: cfg.article.section,
      timeRequired: `PT${cfg.article.readingTimeMinutes}M`,
      author: {
        '@type': 'Person',
        name: cfg.article.authorName,
        jobTitle: cfg.article.authorRole,
      },
      publisher: { '@id': `${origin}/#organization` },
      contentLocation: {
        '@type': 'Place',
        name: cfg.article.locationName,
        geo: {
          '@type': 'GeoCoordinates',
          latitude: cfg.article.geo.lat,
          longitude: cfg.article.geo.lng,
        },
      },
    });
  }

  if (faqPage) {
    graph.push(faqPage);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function applyRouteSeo(route: PageRoute): void {
  const cfg = ROUTE_SEO[route];
  const origin = resolveOrigin();
  const canonicalUrl = `${origin}${cfg.path}`;

  document.title = cfg.title;

  upsertMeta('name', 'description', cfg.description);
  upsertMeta('name', 'keywords', cfg.keywords);
  upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  upsertMeta('name', 'author', cfg.article ? cfg.article.authorName : SITE_NAME);

  upsertLink('canonical', canonicalUrl);

  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:locale', 'en_US');
  upsertMeta('property', 'og:type', cfg.ogType);
  upsertMeta('property', 'og:title', cfg.title);
  upsertMeta('property', 'og:description', cfg.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  const resolvedOgImage = resolveImageUrl(cfg.ogImage, origin);
  upsertMeta('property', 'og:image', resolvedOgImage);
  upsertMeta('property', 'og:image:alt', cfg.ogImageAlt);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', cfg.title);
  upsertMeta('name', 'twitter:description', cfg.description);
  upsertMeta('name', 'twitter:image', resolvedOgImage);
  upsertMeta('name', 'twitter:image:alt', cfg.ogImageAlt);

  if (cfg.article) {
    upsertMeta('property', 'article:published_time', cfg.article.datePublished);
    upsertMeta('property', 'article:modified_time', cfg.article.dateModified);
    upsertMeta('property', 'article:section', cfg.article.section);
    upsertMeta('property', 'article:author', cfg.article.authorName);
  } else {
    removeMeta('property', 'article:published_time');
    removeMeta('property', 'article:modified_time');
    removeMeta('property', 'article:section');
    removeMeta('property', 'article:author');
  }

  let scriptEl = document.getElementById('route-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'route-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(buildJsonLd(route, canonicalUrl, origin));
}
