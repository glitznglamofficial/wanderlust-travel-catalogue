import { useState } from 'react';
import { FaqSection } from '../components/FaqSection';
import { ResilientImage } from '../components/ResilientImage';
import { TiltCard } from '../components/TiltCard';
import { ROUTE_SEO, TRUSTED_EXTERNAL_RESOURCES } from '../data/seoConfig';
import { DESTINATIONS, IMAGES, TRAVEL_PACKAGES } from '../data/wanderlustData';
import type { PageRoute, RegionFilter } from '../types';

interface ExploreDestinationsPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onSelectPackage: (packageSelectValue: string) => void;
}

const REGION_FILTERS: { id: RegionFilter; label: string }[] = [
  { id: 'all', label: 'All Regions (6)' },
  { id: 'alpine', label: 'Alpine & Peaks' },
  { id: 'island', label: 'Islands & Lagoons' },
  { id: 'cultural', label: 'Heritage & Cities' },
];

export function ExploreDestinationsPage({ onNavigate, onSelectPackage }: ExploreDestinationsPageProps) {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');

  const filtered =
    regionFilter === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((dest) => dest.region === regionFilter);

  const handleViewPackages = (packageId: string) => {
    const pkg = TRAVEL_PACKAGES.find((p) => p.id === packageId);
    if (pkg) {
      onSelectPackage(pkg.selectValue);
    }
    onNavigate('packages');
  };

  return (
    <>
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-deep-navy py-section">
        <ResilientImage
          src={IMAGES.heroDaylight}
          alt=""
          decorative
          className="absolute inset-0 w-full h-full object-cover opacity-55"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-navy/80 via-deep-navy/70 to-deep-navy/95" />
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'home');
              }}
              className="font-mono text-mono-sm text-dark-on-surface hover:text-dark-secondary hover:underline cursor-pointer whitespace-nowrap"
            >
              ← Back to Home
            </a>
            <span className="font-mono text-mono-sm text-dark-on-surface-variant">·</span>
            <p className="font-mono text-mono-sm text-dark-secondary uppercase tracking-widest">
              Interactive World Atlas · 48+ Nations
            </p>
          </div>
          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-dark-on-surface max-w-3xl text-balance">
            Explore Destinations
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Filter our curated global atlas by terrain, climate, and travel rhythm. Inspect live coordinates, peak
            seasons, and direct 3D route pairings.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-gutter-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter destinations by terrain">
            {REGION_FILTERS.map((filter) => {
              const active = regionFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setRegionFilter(filter.id)}
                  aria-pressed={active}
                  className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
          <p className="font-mono text-mono-sm text-light-secondary">
            Showing {filtered.length} curated destination{filtered.length === 1 ? '' : 's'}
          </p>
        </div>
      </section>

      {/* Destination Atlas Grid */}
      <section className="py-section max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg perspective-stage">
          {filtered.map((dest) => (
            <TiltCard
              key={dest.id}
              className="tilt-card group relative rounded-lg overflow-hidden bg-deep-navy border border-light-outline-variant min-h-[460px] flex flex-col justify-between transition-transform duration-card-tilt ease-card-tilt"
            >
              <ResilientImage
                src={dest.image}
                alt={dest.imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                fallbackLabel={dest.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/85 to-deep-navy/20" />
              <div className="relative z-10 p-gutter-lg flex items-center justify-between gap-gutter-sm">
                <span
                  className={`font-mono text-mono-sm bg-deep-navy/80 px-gutter-sm py-gutter-xs rounded-full border ${dest.coordsColorClass}`}
                >
                  {dest.coordinates}
                </span>
                <span
                  className={`px-gutter-sm py-gutter-xs rounded-full bg-deep-navy/90 border font-label text-label-sm whitespace-nowrap ${dest.tagClasses}`}
                >
                  {dest.tag}
                </span>
              </div>
              <div className="tilt-card-inner relative z-10 p-gutter-lg flex flex-col gap-gutter-sm">
                <p className={`font-mono text-mono-sm ${dest.peakColorClass}`}>{dest.peakSeason}</p>
                <h2 className="font-headline text-headline-lg-mobile text-dark-on-surface">
                  <a
                    href="/packages"
                    onClick={(e) => {
                      e.preventDefault();
                      handleViewPackages(dest.packageId);
                    }}
                    className="hover:text-dark-secondary transition-colors"
                  >
                    {dest.name}
                  </a>
                </h2>
                <p className="font-body text-body-md text-dark-on-surface-variant">{dest.atlasDescription}</p>
                <div className="pt-gutter-sm flex items-center justify-between border-t border-dark-outline-variant/50">
                  <span className="font-label text-label-sm text-dark-secondary tabular-nums">
                    {dest.priceFrom} · {dest.duration}
                  </span>
                  <a
                    href="/packages"
                    onClick={(e) => {
                      e.preventDefault();
                      handleViewPackages(dest.packageId);
                    }}
                    className="font-label text-label-sm text-dark-on-surface hover:text-dark-secondary cursor-pointer whitespace-nowrap"
                  >
                    {dest.name} Packages →
                  </a>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Seasonal Atlas Matrix */}
      <section className="bg-light-surface-container-low py-section border-y border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="mb-gutter-xl">
            <p className="font-mono text-mono-sm text-light-primary uppercase tracking-widest mb-gutter-xs">
              Expedition Calendar
            </p>
            <h2 className="font-headline text-display-lg-mobile md:text-headline-lg text-light-on-surface">
              Best Months to Depart
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary">SPRING · MAR – MAY</span>
              <h3 className="font-title text-title-lg text-light-on-surface">Kyoto, Bali &amp; Amalfi</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Cherry blossoms in{' '}
                <a
                  href="/stories/japan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('dispatch-japan');
                  }}
                  className="text-light-primary underline decoration-light-primary/40 hover:decoration-light-primary"
                >
                  Kyoto &amp; Mount Fuji
                </a>
                , dry emerald mornings in{' '}
                <a
                  href="/stories/bali"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('dispatch-bali');
                  }}
                  className="text-light-primary underline decoration-light-primary/40 hover:decoration-light-primary"
                >
                  central Ubud
                </a>
                , and quiet cliffside roads before summer peaks.
              </p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-tertiary">SUMMER · JUN – SEP</span>
              <h3 className="font-title text-title-lg text-light-on-surface">Swiss Alps &amp; Dolomites</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                High-altitude{' '}
                <a
                  href="/stories/zermatt"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('dispatch-zermatt');
                  }}
                  className="text-light-primary underline decoration-light-primary/40 hover:decoration-light-primary"
                >
                  Zermatt glacier trails
                </a>{' '}
                open under crisp blue skies with wildflower meadows and late alpine sunsets.
              </p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-primary">WINTER · NOV – FEB</span>
              <h3 className="font-title text-title-lg text-light-on-surface">Maldives, Dubai &amp; Zermatt</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Glass-calm{' '}
                <a
                  href="/packages"
                  onClick={(e) => {
                    e.preventDefault();
                    handleViewPackages('maldives');
                  }}
                  className="text-light-primary underline decoration-light-primary/40 hover:decoration-light-primary"
                >
                  Maldives overwater lagoons
                </a>
                , mild desert evenings, and fresh powder along Switzerland&apos;s Matterhorn.
              </p>
            </div>
          </div>

          <div className="mt-gutter-xl pt-gutter-lg border-t border-light-outline-variant/60 flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">Official Travel Resources:</span>
            {(
              Object.entries(TRUSTED_EXTERNAL_RESOURCES) as [
                keyof typeof TRUSTED_EXTERNAL_RESOURCES,
                { label: string; url: string },
              ][]
            ).map(([key, resource]) => (
              <a
                key={key}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary hover:underline"
              >
                {resource.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <FaqSection heading="Destination Planning Questions" items={ROUTE_SEO.destinations.faqs} />
    </>
  );
}
