import { ROUTE_PATHS } from '../data/seoConfig';
import type { PageRoute } from '../types';

interface FooterProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function Footer({ currentRoute, onNavigate }: FooterProps) {
  const isStoriesActive =
    currentRoute === 'stories' ||
    currentRoute === 'dispatch-zermatt' ||
    currentRoute === 'dispatch-bali' ||
    currentRoute === 'dispatch-japan';

  const makeHref = (route: PageRoute, sectionId?: string) => {
    const base = ROUTE_PATHS[route];
    return sectionId && sectionId !== 'home' ? `${base}#${sectionId}` : base;
  };

  const linkClass = (active: boolean) =>
    `text-left font-body text-body-md transition-colors cursor-pointer w-fit ${
      active ? 'text-light-primary' : 'text-light-on-surface-variant hover:text-light-primary'
    }`;

  return (
    <footer
      id="contact"
      className="bg-light-surface-container-low border-t border-light-outline-variant/60 pt-section pb-gutter-xl"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-outline-variant/40">
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'home');
            }}
            className="flex items-center gap-gutter-sm w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer"
          >
            <span className="w-9 h-9 rounded-full bg-light-primary flex items-center justify-center text-light-on-primary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                public
              </span>
            </span>
            <span className="font-headline text-title-lg text-light-on-surface">WANDERLUST</span>
          </a>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
            Explore Beyond Boundaries. Luxury 3D expedition planning, architectural sanctuaries, and editorial
            storytelling across six continents.
          </p>
          <p className="font-mono text-mono-sm text-light-secondary">
            <a href="mailto:concierge@wanderlust.travel" className="hover:underline">
              concierge@wanderlust.travel
            </a>{' '}
            ·{' '}
            <a href="tel:+41445802490" className="hover:underline">
              +41 44 580 24 90
            </a>
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="md:col-span-3 flex flex-col gap-gutter-sm">
          <h2 className="font-title text-label-lg text-light-on-surface">Navigation</h2>
          <a
            href={makeHref('home', 'home')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'home');
            }}
            className={linkClass(currentRoute === 'home')}
          >
            Home
          </a>
          <a
            href={makeHref('destinations')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('destinations');
            }}
            className={linkClass(currentRoute === 'destinations')}
          >
            Explore Destinations
          </a>
          <a
            href={makeHref('home', 'categories')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'categories');
            }}
            className={linkClass(false)}
          >
            Travel Categories
          </a>
          <a
            href={makeHref('stories')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('stories');
            }}
            className={linkClass(isStoriesActive)}
          >
            Destination Blogs
          </a>
        </nav>

        <nav aria-label="Expeditions and Studio Links" className="md:col-span-4 flex flex-col gap-gutter-sm">
          <h2 className="font-title text-label-lg text-light-on-surface">Expeditions &amp; Studio</h2>
          <a
            href={makeHref('packages')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('packages');
            }}
            className={linkClass(currentRoute === 'packages')}
          >
            Travel Packages
          </a>
          <a
            href={makeHref('home', 'experiences')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'experiences');
            }}
            className={linkClass(false)}
          >
            Travel Guides
          </a>
          <a
            href={makeHref('home', 'gallery')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'gallery');
            }}
            className={linkClass(false)}
          >
            Gallery
          </a>
          <a
            href={currentRoute === 'packages' ? '/packages#reservation-panel' : '/#search-bar'}
            onClick={(e) => {
              e.preventDefault();
              if (currentRoute === 'packages') {
                onNavigate('packages', 'reservation-panel');
              } else {
                onNavigate('home', 'search-bar');
              }
            }}
            className={linkClass(false)}
          >
            Plan Your Journey
          </a>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <p className="font-label text-label-sm text-light-on-surface-variant">
          © 2026 WANDERLUST — Explore Beyond Boundaries. All rights reserved.
        </p>
        <p className="font-mono text-mono-sm text-light-primary">Zurich · Bali · Kyoto · Maldives</p>
      </div>
    </footer>
  );
}
