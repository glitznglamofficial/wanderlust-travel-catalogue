import { useState } from 'react';
import { ROUTE_PATHS } from '../data/seoConfig';
import type { PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  const makeHref = (route: PageRoute, sectionId?: string) => {
    const base = ROUTE_PATHS[route];
    return sectionId && sectionId !== 'home' ? `${base}#${sectionId}` : base;
  };

  const isStoriesActive =
    currentRoute === 'stories' ||
    currentRoute === 'dispatch-zermatt' ||
    currentRoute === 'dispatch-bali' ||
    currentRoute === 'dispatch-japan';

  const isDispatchPage =
    currentRoute === 'dispatch-zermatt' ||
    currentRoute === 'dispatch-bali' ||
    currentRoute === 'dispatch-japan';

  const navLinkClass = (active: boolean) =>
    `font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change ${
      active
        ? 'text-light-primary hover:text-light-secondary'
        : 'text-light-on-surface-variant hover:text-light-primary'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-light-surface/90 backdrop-blur-md border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home', 'home');
          }}
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm text-left cursor-pointer"
        >
          <span className="w-9 h-9 rounded-full bg-light-primary flex items-center justify-center text-light-on-primary shadow-md">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              public
            </span>
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-title-md tracking-wide text-light-on-surface leading-none whitespace-nowrap">
              WANDERLUST
            </span>
            <span className="font-mono text-mono-sm text-light-secondary leading-tight whitespace-nowrap">
              Explore Beyond
            </span>
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-gutter-lg">
          <a
            href={makeHref('home', 'home')}
            aria-current={currentRoute === 'home' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'home');
            }}
            className={`${navLinkClass(currentRoute === 'home')} cursor-pointer`}
          >
            Home
          </a>
          <a
            href={makeHref('destinations')}
            aria-current={currentRoute === 'destinations' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('destinations');
            }}
            className={`${navLinkClass(currentRoute === 'destinations')} cursor-pointer`}
          >
            Explore Destinations
          </a>
          <a
            href={makeHref('home', 'categories')}
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'categories');
            }}
            className={`${navLinkClass(false)} cursor-pointer`}
          >
            Travel Categories
          </a>
          <a
            href={makeHref('stories')}
            aria-current={isStoriesActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('stories');
            }}
            className={`${navLinkClass(isStoriesActive)} cursor-pointer`}
          >
            Destination Blogs
          </a>
          <a
            href={makeHref('packages')}
            aria-current={currentRoute === 'packages' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('packages');
            }}
            className={`${navLinkClass(currentRoute === 'packages')} cursor-pointer`}
          >
            Travel Packages
          </a>
          <a
            href={makeHref('home', 'experiences')}
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'experiences');
            }}
            className={`${navLinkClass(false)} cursor-pointer`}
          >
            Travel Guides
          </a>
          <a
            href={makeHref('home', 'gallery')}
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'gallery');
            }}
            className={`${navLinkClass(false)} cursor-pointer`}
          >
            Gallery
          </a>
          <a
            href={makeHref(currentRoute, 'contact')}
            onClick={(e) => {
              e.preventDefault();
              handleNav(currentRoute, 'contact');
            }}
            className={`${navLinkClass(false)} cursor-pointer`}
          >
            Contact Us
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          {isDispatchPage ? (
            <a
              href="/stories"
              onClick={(e) => {
                e.preventDefault();
                handleNav('stories');
              }}
              className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-high border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:border-light-primary hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Travel Journal</span>
            </a>
          ) : currentRoute === 'packages' ? (
            <a
              href="/packages#reservation-panel"
              onClick={(e) => {
                e.preventDefault();
                handleNav('packages', 'reservation-panel');
              }}
              className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:scale-105 transition-transform duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                luggage
              </span>
              <span>Reserve</span>
            </a>
          ) : (
            <a
              href={currentRoute === 'home' ? '/#search-bar' : '/packages'}
              onClick={(e) => {
                e.preventDefault();
                if (currentRoute === 'home') {
                  handleNav('home', 'search-bar');
                } else {
                  handleNav('packages');
                }
              }}
              className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-high border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:border-light-primary hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                {currentRoute === 'stories' ? 'explore' : 'search'}
              </span>
              <span>Plan Trip</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-high border border-light-outline-variant text-light-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="xl:hidden bg-light-surface-container-low border-t border-light-outline-variant px-gutter-lg py-gutter-md"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
            <a
              href={makeHref('home', 'home')}
              aria-current={currentRoute === 'home' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('home', 'home');
              }}
              className={`flex items-center min-h-[44px] text-left font-label text-label-sm cursor-pointer ${
                currentRoute === 'home' ? 'text-light-primary' : 'text-light-on-surface-variant'
              }`}
            >
              Home
            </a>
            <a
              href={makeHref('destinations')}
              aria-current={currentRoute === 'destinations' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('destinations');
              }}
              className={`flex items-center min-h-[44px] text-left font-label text-label-sm cursor-pointer ${
                currentRoute === 'destinations' ? 'text-light-primary' : 'text-light-on-surface-variant'
              }`}
            >
              Explore Destinations
            </a>
            <a
              href={makeHref('home', 'categories')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('home', 'categories');
              }}
              className="flex items-center min-h-[44px] text-left font-label text-label-sm text-light-on-surface-variant cursor-pointer"
            >
              Travel Categories
            </a>
            <a
              href={makeHref('stories')}
              aria-current={isStoriesActive ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('stories');
              }}
              className={`flex items-center min-h-[44px] text-left font-label text-label-sm cursor-pointer ${
                isStoriesActive ? 'text-light-primary' : 'text-light-on-surface-variant'
              }`}
            >
              Destination Blogs
            </a>
            <a
              href={makeHref('packages')}
              aria-current={currentRoute === 'packages' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('packages');
              }}
              className={`flex items-center min-h-[44px] text-left font-label text-label-sm cursor-pointer ${
                currentRoute === 'packages' ? 'text-light-primary' : 'text-light-on-surface-variant'
              }`}
            >
              Travel Packages
            </a>
            <a
              href={makeHref('home', 'experiences')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('home', 'experiences');
              }}
              className="flex items-center min-h-[44px] text-left font-label text-label-sm text-light-on-surface-variant cursor-pointer"
            >
              Travel Guides
            </a>
            <a
              href={makeHref('home', 'gallery')}
              onClick={(e) => {
                e.preventDefault();
                handleNav('home', 'gallery');
              }}
              className="flex items-center min-h-[44px] text-left font-label text-label-sm text-light-on-surface-variant cursor-pointer"
            >
              Gallery
            </a>
            <a
              href={makeHref(currentRoute, 'contact')}
              onClick={(e) => {
                e.preventDefault();
                handleNav(currentRoute, 'contact');
              }}
              className="flex items-center min-h-[44px] text-left font-label text-label-sm text-light-on-surface-variant cursor-pointer"
            >
              Contact Us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
