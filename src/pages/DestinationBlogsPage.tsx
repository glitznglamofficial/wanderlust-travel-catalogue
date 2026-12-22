import { FaqSection } from '../components/FaqSection';
import { ResilientImage } from '../components/ResilientImage';
import { ROUTE_PATHS, ROUTE_SEO } from '../data/seoConfig';
import { DISPATCH_STORIES } from '../data/wanderlustData';
import type { PageRoute } from '../types';

interface DestinationBlogsPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function DestinationBlogsPage({ onNavigate }: DestinationBlogsPageProps) {
  return (
    <>
      {/* Editorial Magazine Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xs">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'home');
              }}
              className="font-mono text-mono-sm text-light-primary hover:underline cursor-pointer whitespace-nowrap"
            >
              ← Back to Home
            </a>
            <span className="font-mono text-mono-sm text-light-outline">·</span>
            <p className="font-mono text-mono-sm text-light-secondary uppercase tracking-widest">
              The WANDERLUST Journal · Field Dispatches
            </p>
          </div>
          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-light-on-surface text-balance mb-gutter-md">
            Travel Stories
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Long-form dispatches from our photographers, mountaineers, and architectural curators across{' '}
            <a
              href="/stories/zermatt"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('dispatch-zermatt');
              }}
              className="text-light-primary underline decoration-light-primary/40 hover:decoration-light-primary"
            >
              Switzerland
            </a>
            ,{' '}
            <a
              href="/stories/bali"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('dispatch-bali');
              }}
              className="text-light-primary underline decoration-light-primary/40 hover:decoration-light-primary"
            >
              Bali
            </a>
            , and{' '}
            <a
              href="/stories/japan"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('dispatch-japan');
              }}
              className="text-light-primary underline decoration-light-primary/40 hover:decoration-light-primary"
            >
              Japan
            </a>
            .
          </p>
        </div>
      </section>

      {/* Full-Length Featured Dispatches */}
      <section className="py-section max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-2xl">
        {DISPATCH_STORIES.map((story, idx) => {
          const reversed = idx === 1;
          return (
            <article
              key={story.id}
              className="bg-light-surface-container-lowest rounded-xl overflow-hidden border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 shadow-sm"
            >
              <div className={`lg:col-span-5 relative min-h-[340px] bg-deep-navy ${reversed ? 'lg:order-2' : ''}`}>
                <ResilientImage
                  src={story.image}
                  alt={story.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={story.country}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding={idx === 0 ? 'sync' : 'async'}
                  fetchPriority={idx === 0 ? 'high' : undefined}
                />
              </div>
              <div
                className={`lg:col-span-7 p-gutter-xl flex flex-col justify-between gap-gutter-md ${
                  reversed ? 'lg:order-1' : ''
                }`}
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className={`font-mono text-mono-sm ${story.tagColorClass}`}>
                      {story.country} · {story.readTime}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">{story.coordinates}</span>
                  </div>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                    <a
                      href={ROUTE_PATHS[story.route]}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(story.route);
                      }}
                      className="hover:text-light-primary transition-colors"
                    >
                      {story.title}
                    </a>
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{story.excerpt}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {story.secondaryExcerpt}
                  </p>
                </div>
                <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    By {story.author} · {story.authorRole}
                  </span>
                  <a
                    href={ROUTE_PATHS[story.route]}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(story.route);
                    }}
                    className="font-label text-label-sm text-light-primary hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Read {story.country.charAt(0) + story.country.slice(1).toLowerCase()} Guide →
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <FaqSection heading="About the WANDERLUST Journal" items={ROUTE_SEO.stories.faqs} />
    </>
  );
}
