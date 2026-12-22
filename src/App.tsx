import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ImageAltTooltip } from './components/ImageAltTooltip';
import { LEGACY_REDIRECTS, ROUTE_PATHS } from './data/seoConfig';
import { DestinationBlogsPage } from './pages/DestinationBlogsPage';
import { DispatchPage } from './pages/DispatchPage';
import { ExploreDestinationsPage } from './pages/ExploreDestinationsPage';
import { HomePage } from './pages/HomePage';
import { TravelPackagesPage } from './pages/TravelPackagesPage';
import type { PageRoute } from './types';
import { applyRouteSeo } from './utils/seo';

function resolveRouteFromPath(pathname: string): { route: PageRoute; redirected: boolean } {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const exactEntry = Object.entries(ROUTE_PATHS).find(([, path]) => path === normalized);
  if (exactEntry) {
    return { route: exactEntry[0] as PageRoute, redirected: false };
  }

  const lower = normalized.toLowerCase();
  const legacyMatch =
    LEGACY_REDIRECTS[normalized] ??
    LEGACY_REDIRECTS[lower];
  if (legacyMatch) {
    return { route: legacyMatch, redirected: true };
  }

  return { route: 'home', redirected: false };
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => {
    const resolved = resolveRouteFromPath(window.location.pathname);
    return resolved.route;
  });
  const [selectedPackage, setSelectedPackage] = useState('Maldives Atoll Escape ($4,290)');

  // Normalize legacy/alias URLs to canonical lowercase hyphenated paths
  useEffect(() => {
    const resolved = resolveRouteFromPath(window.location.pathname);
    if (resolved.redirected) {
      const canonical = `${ROUTE_PATHS[resolved.route]}${window.location.hash}`;
      window.history.replaceState({}, '', canonical);
    }
  }, []);

  // Sync document title, meta description, canonical URL, OpenGraph, Twitter, and JSON-LD per route
  useEffect(() => {
    applyRouteSeo(currentRoute);
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      const { route: nextRoute } = resolveRouteFromPath(window.location.pathname);
      setCurrentRoute(nextRoute);
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.getElementById(hashId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }, 40);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (route: PageRoute, sectionId?: string) => {
    const targetPath = ROUTE_PATHS[route];
    const nextUrl = sectionId && sectionId !== 'home' ? `${targetPath}#${sectionId}` : targetPath;
    const currentUrl = `${window.location.pathname}${window.location.hash}`;
    if (currentUrl !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setCurrentRoute(route);

    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header currentRoute={currentRoute} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomePage onNavigate={handleNavigate} onSelectPackage={setSelectedPackage} />
        )}
        {currentRoute === 'destinations' && (
          <ExploreDestinationsPage
            onNavigate={handleNavigate}
            onSelectPackage={setSelectedPackage}
          />
        )}
        {currentRoute === 'stories' && <DestinationBlogsPage onNavigate={handleNavigate} />}
        {currentRoute === 'packages' && (
          <TravelPackagesPage
            selectedPackage={selectedPackage}
            onSelectPackage={setSelectedPackage}
            onNavigate={handleNavigate}
          />
        )}
        {currentRoute === 'dispatch-zermatt' && (
          <DispatchPage
            dispatchId="zermatt"
            onNavigate={handleNavigate}
            onSelectPackage={setSelectedPackage}
          />
        )}
        {currentRoute === 'dispatch-bali' && (
          <DispatchPage
            dispatchId="bali"
            onNavigate={handleNavigate}
            onSelectPackage={setSelectedPackage}
          />
        )}
        {currentRoute === 'dispatch-japan' && (
          <DispatchPage
            dispatchId="japan"
            onNavigate={handleNavigate}
            onSelectPackage={setSelectedPackage}
          />
        )}
      </main>

      <Footer currentRoute={currentRoute} onNavigate={handleNavigate} />
      <ImageAltTooltip />
    </div>
  );
}
