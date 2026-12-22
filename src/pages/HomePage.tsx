import { type FormEvent, useEffect, useRef, useState } from 'react';
import { FaqSection } from '../components/FaqSection';
import { ResilientImage } from '../components/ResilientImage';
import { TiltCard } from '../components/TiltCard';
import { ROUTE_PATHS, ROUTE_SEO } from '../data/seoConfig';
import {
  DESTINATIONS,
  DISPATCH_STORIES,
  GALLERY_ITEMS,
  IMAGES,
  TRAVEL_PACKAGES,
  TRAVEL_STYLES,
} from '../data/wanderlustData';
import type { PageRoute, TravelStyle } from '../types';

interface HomePageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onSelectPackage: (packageSelectValue: string) => void;
}

export function HomePage({ onNavigate, onSelectPackage }: HomePageProps) {
  const heroBgRef = useRef<HTMLDivElement | null>(null);
  const heroCloudRef = useRef<HTMLDivElement | null>(null);

  // Search form state
  const [searchLocation, setSearchLocation] = useState('');
  const [searchDate, setSearchDate] = useState('2027-04-15');
  const [searchTravellers, setSearchTravellers] = useState('2');
  const [activeSearchQuery, setActiveSearchQuery] = useState<string | null>(null);
  const [searchFeedbackText, setSearchFeedbackText] = useState<string | null>(null);

  // Travel Style interactive selection
  const [activeStyle, setActiveStyle] = useState<TravelStyle | null>(null);

  // Gallery lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId: number | null = null;
    let latestCx = 0;
    let latestCy = 0;

    const resetTransforms = () => {
      if (heroBgRef.current) heroBgRef.current.style.transform = '';
      if (heroCloudRef.current) heroCloudRef.current.style.transform = '';
    };

    const applyParallax = () => {
      rafId = null;
      if (mq.matches) {
        resetTransforms();
        return;
      }
      if (heroBgRef.current) {
        heroBgRef.current.style.transform = `translate3d(${(latestCx * 0.12 * 32).toFixed(1)}px, ${(latestCy * 0.12 * 24).toFixed(1)}px, 0)`;
      }
      if (heroCloudRef.current) {
        heroCloudRef.current.style.transform = `translate3d(${(latestCx * 0.25 * 32).toFixed(1)}px, ${(latestCy * 0.25 * 24).toFixed(1)}px, 0)`;
      }
    };

    const onReduceChange = () => {
      if (mq.matches) resetTransforms();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (mq.matches) return;
      latestCx = (e.clientX / window.innerWidth - 0.5) * 2;
      latestCy = (e.clientY / window.innerHeight - 0.5) * 2;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    mq.addEventListener('change', onReduceChange);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      mq.removeEventListener('change', onReduceChange);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchLocation.trim();
    const locLabel = trimmed || 'All Destinations';
    const dateLabel = searchDate || 'Flexible Dates';
    const travellersLabel = searchTravellers || '2';
    setActiveSearchQuery(trimmed.toLowerCase());
    setSearchFeedbackText(
      `Showing curated expeditions for "${locLabel}" · ${dateLabel} · ${travellersLabel} explorer(s).`
    );
    document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchReset = () => {
    setSearchLocation('');
    setActiveSearchQuery(null);
    setSearchFeedbackText(null);
  };

  const handleGlobePinClick = (destName: string) => {
    setSearchLocation(destName);
    setActiveSearchQuery(destName.toLowerCase());
    setSearchFeedbackText(
      `Showing curated expeditions for "${destName}" · ${searchDate} · ${searchTravellers} explorer(s).`
    );
    document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email) return;
    setNewsletterStatus(`Welcome aboard, ${email} — your first WANDERLUST dispatch is on its way.`);
    setNewsletterEmail('');
  };

  const filteredDestinations = activeSearchQuery
    ? DESTINATIONS.filter(
        (d) =>
          d.name.toLowerCase().includes(activeSearchQuery) ||
          d.tag.toLowerCase().includes(activeSearchQuery) ||
          d.shortDescription.toLowerCase().includes(activeSearchQuery)
      )
    : DESTINATIONS;

  const displayedDestinations =
    filteredDestinations.length > 0 ? filteredDestinations : DESTINATIONS;

  const selectedStyleObj = activeStyle
    ? TRAVEL_STYLES.find((s) => s.id === activeStyle)
    : null;

  const styleMatchedPackages = selectedStyleObj
    ? TRAVEL_PACKAGES.filter((p) => selectedStyleObj.recommendedPackageIds.includes(p.id))
    : [];

  return (
    <>
      {/* 1. IMMERSIVE 3D HERO SECTION */}
      <section id="home" className="relative overflow-hidden bg-deep-navy pt-gutter-xl pb-section lg:py-section">
        <div className="absolute inset-0 z-0">
          <div ref={heroBgRef} className="w-full h-full will-change-transform">
            <ResilientImage
              src={IMAGES.heroDaylight}
              alt="Aerial view of an emerald tropical archipelago with misty peaks and turquoise coral lagoons at sunrise"
              className="w-full h-full object-cover object-center opacity-80"
              fallbackLabel="WANDERLUST · 3D Atlas Edition"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-deep-navy/70 via-deep-navy/60 to-deep-navy/90" />
        </div>

        {/* Floating 3D Atmospheric Elements */}
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
          <div ref={heroCloudRef} className="anim-cloud absolute top-10 left-10 opacity-50 will-change-transform">
            <svg width="160" height="64" viewBox="0 0 160 64" fill="none" aria-hidden="true" focusable="false">
              <path
                d="M36 52H128C141.255 52 152 41.2548 152 28C152 15.6578 142.68 5.49225 130.68 4.14746C125.18 1.50087 119.01 0 112.5 0C96.26 0 82.41 9.69 76.24 23.6C72.73 21.32 68.54 20 64 20C51.85 20 42 29.85 42 42C42 42.34 42.01 42.67 42.02 43C31.95 43.52 24 51.84 24 62H36V52Z"
                fill="#EFF0FF"
              />
            </svg>
          </div>
          <div className="anim-plane absolute top-20 right-1/4 flex items-center gap-gutter-xs">
            <span className="w-16 h-px bg-gradient-to-r from-transparent to-turquoise/80" />
            <span className="material-symbols-outlined text-turquoise text-title-lg" aria-hidden="true">
              flight
            </span>
          </div>
        </div>

        {/* Hero Foreground Centered Stack */}
        <div className="relative z-20 max-w-5xl mx-auto px-gutter-md lg:px-page-margin flex flex-col items-center text-center gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-deep-navy/80 backdrop-blur-md border border-turquoise/50">
            <span className="w-2 h-2 rounded-full bg-turquoise" />
            <span className="font-mono text-mono-sm text-dark-secondary tracking-wider uppercase">
              WANDERLUST · 3D Atlas Edition
            </span>
          </div>

          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-dark-on-surface text-balance">
            THE WORLD IS YOURS TO EXPLORE.
          </h1>

          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            Discover extraordinary places, experience different cultures and turn your travel dreams into
            unforgettable memories.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <button
              type="button"
              onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise active:scale-95 shadow-xl cursor-pointer whitespace-nowrap"
            >
              <span>Explore Destinations</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>

            <button
              type="button"
              onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-surface text-light-on-surface font-label text-label-lg transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise active:scale-95 shadow-xl cursor-pointer whitespace-nowrap"
            >
              <span>Discover Your Journey</span>
            </button>
          </div>

          {/* Centered 3D Globe + Flanking Postcards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-center pt-gutter-md perspective-stage">
            <a
              href="/stories/japan"
              aria-label="Read the Kyoto and Mount Fuji travel guide"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('dispatch-japan');
              }}
              className="anim-float-reverse hidden md:flex items-center gap-gutter-sm bg-light-surface/95 backdrop-blur-md p-gutter-sm rounded-md border border-light-outline-variant shadow-2xl justify-self-end cursor-pointer hover:border-light-primary transition-colors"
              style={{ transform: 'rotate(-3deg)' }}
            >
              <ResilientImage
                src={IMAGES.japan}
                alt="Traditional wooden Kyoto pagoda framed by spring cherry blossoms, glowing paper lanterns, and distant Mount Fuji at twilight"
                className="w-14 h-14 rounded-sm object-cover"
                loading="eager"
                decoding="async"
                width={56}
                height={56}
              />
              <div className="text-left pr-gutter-sm">
                <p className="font-mono text-mono-sm text-light-primary">POSTCARD · 35°N</p>
                <p className="font-title text-body-md text-light-on-surface font-semibold">Kyoto &amp; Fuji</p>
                <p className="font-label text-label-sm text-light-tertiary">Spring Equinox</p>
              </div>
            </a>

            <div className="relative w-48 h-48 mx-auto flex items-center justify-center cursor-grab">
              <div className="absolute inset-2 rounded-full bg-turquoise/25 blur-xl" />
              <div className="globe-3d relative w-44 h-44 rounded-full bg-gradient-to-br from-electric-blue/50 via-deep-navy/80 to-turquoise/40 border border-turquoise/70 shadow-2xl flex items-center justify-center">
                <div className="globe-ring" style={{ transform: 'rotateY(0deg)' }} />
                <div className="globe-ring" style={{ transform: 'rotateY(45deg)' }} />
                <div className="globe-ring" style={{ transform: 'rotateY(90deg)' }} />
                <div className="globe-ring" style={{ transform: 'rotateX(60deg)' }} />
                <span className="font-mono text-mono-sm text-dark-secondary bg-deep-navy/85 px-gutter-sm py-gutter-xs rounded-full border border-turquoise/40 whitespace-nowrap">
                  3D GLOBE · LIVE
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleGlobePinClick('Switzerland')}
                className="anim-float-slow absolute top-1 left-0 flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface/95 border border-light-outline-variant text-light-on-surface shadow-md cursor-pointer hover:border-light-primary"
              >
                <span className="material-symbols-outlined text-light-primary text-body-md" aria-hidden="true">
                  location_on
                </span>
                <span className="font-mono text-mono-sm">Zermatt</span>
              </button>
              <button
                type="button"
                onClick={() => handleGlobePinClick('Bali')}
                className="anim-float-reverse absolute bottom-2 right-0 flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface/95 border border-light-outline-variant text-light-on-surface shadow-md cursor-pointer hover:border-light-tertiary"
              >
                <span className="material-symbols-outlined text-light-tertiary text-body-md" aria-hidden="true">
                  location_on
                </span>
                <span className="font-mono text-mono-sm">Bali</span>
              </button>
            </div>

            <a
              href="/packages#reservation-panel"
              aria-label="Explore the Maldives Atoll Escape travel package"
              onClick={(e) => {
                e.preventDefault();
                onSelectPackage('Maldives Atoll Escape ($4,290)');
                onNavigate('packages', 'reservation-panel');
              }}
              className="anim-float-slow hidden md:flex items-center gap-gutter-sm bg-light-surface/95 backdrop-blur-md p-gutter-sm rounded-md border border-light-outline-variant shadow-2xl justify-self-start cursor-pointer hover:border-light-secondary transition-colors"
              style={{ transform: 'rotate(3deg)' }}
            >
              <ResilientImage
                src={IMAGES.maldives}
                alt="Minimalist thatched overwater villas with plunge pools above a turquoise Maldives coral lagoon at golden hour"
                className="w-14 h-14 rounded-sm object-cover"
                loading="eager"
                decoding="async"
                width={56}
                height={56}
              />
              <div className="text-left pr-gutter-sm">
                <p className="font-mono text-mono-sm text-light-secondary">POSTCARD · 04°N</p>
                <p className="font-title text-body-md text-light-on-surface font-semibold">Maldives Atolls</p>
                <p className="font-label text-label-sm text-light-tertiary">Sunset Overwater</p>
              </div>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-gutter-xl pt-gutter-md border-t border-dark-outline-variant/50 w-full max-w-lg">
            <div>
              <p className="font-headline text-headline-md text-dark-secondary tabular-nums">48+</p>
              <p className="font-label text-label-sm text-dark-on-surface-variant">Curated Nations</p>
            </div>
            <div>
              <p className="font-headline text-headline-md text-dark-tertiary tabular-nums">3D</p>
              <p className="font-label text-label-sm text-dark-on-surface-variant">Interactive Atlas</p>
            </div>
            <div>
              <p className="font-headline text-headline-md text-lavender tabular-nums">24/7</p>
              <p className="font-label text-label-sm text-dark-on-surface-variant">Private Concierge</p>
            </div>
          </div>
        </div>

        {/* Moving Ocean Waves Divider transitioning into Light Surface */}
        <div className="relative z-20 mt-gutter-xl overflow-hidden leading-none" aria-hidden="true">
          <svg
            className="anim-wave w-[110%] h-12 text-light-surface-container-low"
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M0,28 C240,58 480,0 720,28 C960,56 1200,4 1440,28 L1440,60 L0,60 Z" opacity="0.6" />
            <path d="M0,40 C320,10 640,58 960,32 C1180,14 1320,42 1440,36 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* 2. INTERACTIVE DESTINATION SEARCH SECTION */}
      <section id="search-bar" className="bg-light-surface-container-low py-gutter-xl border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-md lg:px-page-margin">
          <form
            onSubmit={handleSearchSubmit}
            className="bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant shadow-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end"
          >
            <div className="md:col-span-4">
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-sm text-light-secondary">Location</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-light-secondary pointer-events-none"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <input
                    id="search-location"
                    type="text"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    placeholder="Switzerland, Bali, Japan..."
                    className="w-full rounded-[12px] bg-light-surface-container-low border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant pl-10 pr-gutter-md py-gutter-sm font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>
            </div>

            <div className="md:col-span-3">
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-sm text-light-tertiary">Travel Dates</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-light-tertiary pointer-events-none"
                    aria-hidden="true"
                  >
                    calendar_month
                  </span>
                  <input
                    id="search-dates"
                    type="date"
                    value={searchDate}
                    onChange={(e) => setSearchDate(e.target.value)}
                    className="w-full rounded-[12px] bg-light-surface-container-low border border-light-outline-variant text-light-on-surface pl-10 pr-gutter-md py-gutter-sm font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>
            </div>

            <div className="md:col-span-2">
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-sm text-light-primary">Travellers</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-light-primary pointer-events-none"
                    aria-hidden="true"
                  >
                    group
                  </span>
                  <select
                    id="search-travellers"
                    value={searchTravellers}
                    onChange={(e) => setSearchTravellers(e.target.value)}
                    className="w-full rounded-[12px] bg-light-surface-container-low border border-light-outline-variant text-light-on-surface pl-10 pr-gutter-md py-gutter-sm font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  >
                    <option value="1">1 Explorer</option>
                    <option value="2">2 Explorers</option>
                    <option value="4">4 Family</option>
                    <option value="6">6 Private Group</option>
                  </select>
                </div>
              </label>
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm h-10 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  explore
                </span>
                <span>Search Expeditions</span>
              </button>
            </div>
          </form>

          {searchFeedbackText && (
            <div className="mt-gutter-md px-gutter-md py-gutter-sm rounded-[12px] bg-light-surface-container border border-light-secondary flex items-center justify-between gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface">
                {searchFeedbackText}{' '}
                {activeSearchQuery && filteredDestinations.length === 0 && (
                  <span className="text-light-tertiary font-medium">
                    No exact region match — displaying all 6 flagship destinations.
                  </span>
                )}
              </p>
              <button
                type="button"
                onClick={handleSearchReset}
                className="font-label text-label-sm text-light-primary hover:underline cursor-pointer shrink-0"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. TRENDING DESTINATIONS */}
      <section id="destinations" className="py-section max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <p className="font-mono text-mono-sm text-light-secondary uppercase tracking-widest mb-gutter-xs">
              Curated Atlas · 01
            </p>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Trending Destinations
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              Hover any destination to experience live 3D depth. Select a region to jump to its{' '}
              <a
                href="/packages"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('packages');
                }}
                className="text-light-primary underline decoration-light-primary/40 hover:decoration-light-primary"
              >
                bespoke travel packages
              </a>
              .
            </p>
            <a
              href="/destinations"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('destinations');
              }}
              className="self-start sm:self-auto px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-primary hover:border-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Full Atlas →
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg perspective-stage">
          {displayedDestinations.map((dest) => (
            <TiltCard
              key={dest.id}
              onClick={() => onNavigate('destinations')}
              className={`${
                dest.featuredWide && !activeSearchQuery ? 'lg:col-span-2' : ''
              } tilt-card group relative rounded-lg overflow-hidden bg-deep-navy border border-light-outline-variant min-h-[400px] flex flex-col justify-end transition-transform duration-card-tilt ease-card-tilt cursor-pointer`}
            >
              <ResilientImage
                src={dest.image}
                alt={dest.imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                fallbackLabel={dest.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/85 to-deep-navy/10" />
              <div className="tilt-card-inner relative z-10 p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className={`font-mono text-mono-sm ${dest.coordsColorClass.split(' ')[0]}`}>
                    {dest.coordinates}
                  </span>
                  <span
                    className={`px-gutter-sm py-gutter-xs rounded-full bg-deep-navy/90 border font-label text-label-sm whitespace-nowrap ${dest.tagClasses}`}
                  >
                    {dest.tag}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-dark-on-surface">
                  <a
                    href="/destinations"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onNavigate('destinations');
                    }}
                    className="hover:text-dark-secondary transition-colors"
                  >
                    Explore {dest.name}
                  </a>
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{dest.shortDescription}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* 4. EXPLORE BY TRAVEL STYLE */}
      <section
        id="categories"
        className="bg-light-surface-container-low py-section border-y border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <p className="font-mono text-mono-sm text-light-tertiary uppercase tracking-widest mb-gutter-xs">
                Travel Categories · 02
              </p>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Explore by Travel Style
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Choose your rhythm. Select a travel style to preview curated itinerary highlights.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
            {TRAVEL_STYLES.map((style) => {
              const isSelected = activeStyle === style.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setActiveStyle((prev) => (prev === style.id ? null : style.id))}
                  aria-pressed={isSelected}
                  className={`text-left bg-light-surface-container-lowest rounded-lg p-gutter-lg border flex flex-col justify-between gap-gutter-lg transition-transform duration-card-tilt hover:-translate-y-1 cursor-pointer ${
                    isSelected
                      ? 'border-light-primary ring-2 ring-light-primary/20 shadow-md'
                      : `border-light-outline-variant ${style.hoverBorder}`
                  }`}
                >
                  <span
                    className={`w-12 h-12 rounded-full ${style.accentBg} ${style.accentText} flex items-center justify-center`}
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {style.icon}
                    </span>
                  </span>
                  <div>
                    <h3 className="font-title text-title-lg text-light-on-surface mb-gutter-xs">{style.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">{style.description}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {selectedStyleObj && (
            <div className="mt-gutter-lg bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-primary/30 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs max-w-xl">
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Curated Rhythm · {selectedStyleObj.title}
                </span>
                <p className="font-body text-body-md text-light-on-surface">{selectedStyleObj.highlightNote}</p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {styleMatchedPackages.map((pkg) => (
                  <a
                    key={pkg.id}
                    href="/packages#reservation-panel"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPackage(pkg.selectValue);
                      onNavigate('packages', 'reservation-panel');
                    }}
                    className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {pkg.title} · {pkg.price} →
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. FEATURED TRAVEL EXPERIENCES & GUIDES */}
      <section id="experiences" className="py-section max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="mb-gutter-xl">
          <p className="font-mono text-mono-sm text-light-primary uppercase tracking-widest mb-gutter-xs">
            Travel Guides · 03
          </p>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Featured Travel Experiences
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <a
            href="/stories/zermatt"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('dispatch-zermatt');
            }}
            className="lg:col-span-7 relative rounded-lg overflow-hidden min-h-[340px] border border-light-outline-variant flex items-end bg-deep-navy group cursor-pointer"
          >
            <ResilientImage
              src={IMAGES.expMountains}
              alt="Sunlit Swiss Alpine ridge trail above morning valley clouds near Zermatt"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              fallbackLabel="Mountain Adventures"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/85 to-deep-navy/10" />
            <div className="relative z-10 p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-dark-tertiary">HIGH-ALTITUDE GUIDE</span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                Mountain Adventures
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
                Traverse cloud-piercing ridges in the Swiss Alps and Dolomites with certified alpine guides and
                private refuge dining.
              </p>
            </div>
          </a>

          <a
            href="/stories/bali"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('dispatch-bali');
            }}
            className="lg:col-span-5 relative rounded-lg overflow-hidden min-h-[340px] border border-light-outline-variant flex items-end bg-deep-navy group cursor-pointer"
          >
            <ResilientImage
              src={IMAGES.expTropical}
              alt="Secret turquoise lagoon framed by limestone sea cliffs at Nusa Penida, Bali"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              fallbackLabel="Tropical Escapes"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/85 to-deep-navy/10" />
            <div className="relative z-10 p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-dark-secondary">ISLAND ARCHIPELAGO</span>
              <h3 className="font-headline text-headline-md text-dark-on-surface">Tropical Escapes</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Sail hidden turquoise lagoons, snorkel living coral gardens, and anchor at untouched sandbars.
              </p>
            </div>
          </a>

          <a
            href="/stories/japan"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('dispatch-japan');
            }}
            className="lg:col-span-5 relative rounded-lg overflow-hidden min-h-[320px] border border-light-outline-variant flex items-end bg-deep-navy group cursor-pointer"
          >
            <ResilientImage
              src={IMAGES.expCultural}
              alt="Lantern-lit historic stone street in Kyoto, Japan at dusk"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              fallbackLabel="Cultural Journeys"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/85 to-deep-navy/10" />
            <div className="relative z-10 p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-lavender">HERITAGE &amp; CRAFT</span>
              <h3 className="font-headline text-headline-md text-dark-on-surface">Cultural Journeys</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                After-hours temple access, master ceramicist workshops, and lantern-lit culinary walks.
              </p>
            </div>
          </a>

          <a
            href="/packages"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('packages');
            }}
            className="lg:col-span-7 relative rounded-lg overflow-hidden min-h-[320px] border border-light-outline-variant flex items-end bg-deep-navy group cursor-pointer"
          >
            <ResilientImage
              src={IMAGES.expLuxury}
              alt="Cliffside infinity pool overlooking a turquoise ocean at sunset"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
              fallbackLabel="Luxury Stays"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/85 to-deep-navy/10" />
            <div className="relative z-10 p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-dark-tertiary">ARCHITECTURAL SANCTUARIES</span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                Luxury Stays
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
                Cliffside infinity estates and glass-walled eco-pavillions curated for effortless stillness.
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* 6. POPULAR TRAVEL PACKAGES */}
      <section
        id="packages"
        className="bg-light-surface-container-low py-section border-y border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <p className="font-mono text-mono-sm text-light-tertiary uppercase tracking-widest mb-gutter-xs">
                Signature Itineraries · 04
              </p>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Popular Travel Packages
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              All-inclusive private journeys with curated boutique stays, transfers, and local expedition hosts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {TRAVEL_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="bg-light-surface-container-lowest rounded-lg overflow-hidden border border-light-outline-variant flex flex-col justify-between h-full group"
              >
                <div>
                  <div className="relative h-44 bg-deep-navy overflow-hidden">
                    <ResilientImage
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                      fallbackLabel={pkg.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-gutter-sm py-gutter-xs rounded-full bg-deep-navy/85 border border-turquoise/40 font-mono text-mono-sm text-dark-secondary">
                      {pkg.duration}
                    </span>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <span className="font-mono text-mono-sm text-light-secondary uppercase">{pkg.destination}</span>
                      <span className="font-title text-title-md text-light-tertiary tabular-nums">{pkg.price}</span>
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      <a
                        href="/packages"
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectPackage(pkg.selectValue);
                          onNavigate('packages');
                        }}
                        className="hover:text-light-primary transition-colors"
                      >
                        {pkg.title}
                      </a>
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">{pkg.shortSummary}</p>
                  </div>
                </div>
                <footer className="mx-gutter-lg mb-gutter-lg pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                  <span className={`font-label text-label-sm ${pkg.badgeColorClass}`}>{pkg.badgeText}</span>
                  <a
                    href="/packages#reservation-panel"
                    aria-label={`Reserve ${pkg.title}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPackage(pkg.selectValue);
                      onNavigate('packages', 'reservation-panel');
                    }}
                    className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:scale-105 transition-transform duration-state-change cursor-pointer whitespace-nowrap"
                  >
                    Reserve
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TRAVEL STORIES (Destination Blogs) */}
      <section id="stories" className="py-section max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="mb-gutter-xl">
          <p className="font-mono text-mono-sm text-light-secondary uppercase tracking-widest mb-gutter-xs">
            Destination Blogs · 05
          </p>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Travel Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {DISPATCH_STORIES.map((story) => (
            <article
              key={story.id}
              className="bg-light-surface-container-lowest rounded-lg overflow-hidden border border-light-outline-variant flex flex-col justify-between h-full"
            >
              <div>
                <ResilientImage
                  src={story.image}
                  alt={story.imageAlt}
                  className="w-full h-52 object-cover"
                  fallbackLabel={story.country}
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-mono-sm ${story.tagColorClass}`}>
                      {story.country} · {story.readTime}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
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
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{story.excerpt}</p>
                </div>
              </div>
              <div className="px-gutter-lg pb-gutter-lg">
                <a
                  href={ROUTE_PATHS[story.route]}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(story.route);
                  }}
                  className="font-label text-label-sm text-light-secondary hover:underline cursor-pointer"
                >
                  Read {story.country.charAt(0) + story.country.slice(1).toLowerCase()} Guide →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. GALLERY & WHY TRAVEL WITH US */}
      <section
        id="gallery"
        className="bg-light-surface-container-low py-section border-y border-light-outline-variant/60"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-md">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.alt}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden rounded-lg border border-light-outline-variant cursor-pointer ${item.offsetClass}`}
                aria-label={`View gallery photo: ${item.alt}`}
              >
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-56 object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
              </button>
            ))}
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div>
              <p className="font-mono text-mono-sm text-light-secondary uppercase tracking-widest mb-gutter-xs">
                The WANDERLUST Standard · 06
              </p>
              <h2 className="font-headline text-display-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Why Travel With Us
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="bg-light-surface-container-lowest rounded-md p-gutter-md border border-light-outline-variant">
                <span className="material-symbols-outlined text-light-secondary text-title-lg mb-gutter-xs" aria-hidden="true">
                  3d_rotation
                </span>
                <h3 className="font-title text-title-md text-light-on-surface mb-gutter-xs">3D Route Preview</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Inspect terrain, sun angles, and transfer paths before you depart.
                </p>
              </div>
              <div className="bg-light-surface-container-lowest rounded-md p-gutter-md border border-light-outline-variant">
                <span className="material-symbols-outlined text-light-tertiary text-title-lg mb-gutter-xs" aria-hidden="true">
                  verified
                </span>
                <h3 className="font-title text-title-md text-light-on-surface mb-gutter-xs">Local Curators</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Every itinerary is co-authored with architects, chefs, and mountaineers.
                </p>
              </div>
              <div className="bg-light-surface-container-lowest rounded-md p-gutter-md border border-light-outline-variant">
                <span className="material-symbols-outlined text-light-primary text-title-lg mb-gutter-xs" aria-hidden="true">
                  eco
                </span>
                <h3 className="font-title text-title-md text-light-on-surface mb-gutter-xs">100% Reef-Safe</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Every booking funds coral restoration and alpine trail conservation.
                </p>
              </div>
              <div className="bg-light-surface-container-lowest rounded-md p-gutter-md border border-light-outline-variant">
                <span className="material-symbols-outlined text-light-tertiary text-title-lg mb-gutter-xs" aria-hidden="true">
                  support_agent
                </span>
                <h3 className="font-title text-title-md text-light-on-surface mb-gutter-xs">24/7 Live Desk</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Direct satellite &amp; concierge support anywhere across 48 countries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CUSTOMER TESTIMONIALS */}
      <section className="py-section max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="mb-gutter-xl">
          <p className="font-mono text-mono-sm text-light-primary uppercase tracking-widest mb-gutter-xs">
            Explorer Voices · 07
          </p>
          <h2 className="font-headline text-display-lg-mobile md:text-headline-lg text-light-on-surface">
            Unforgettable Memories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <blockquote className="bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant flex flex-col justify-between gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              “WANDERLUST turned our Swiss Alps honeymoon into pure cinema—private glacier sunrise, seamless rail
              transfers, and zero guesswork.”
            </p>
            <footer className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
              <span className="font-title text-body-md font-semibold text-light-secondary">Elena Rostova</span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">Switzerland · 2026</span>
            </footer>
          </blockquote>

          <blockquote className="bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant flex flex-col justify-between gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              “Our Kyoto cultural journey felt like stepping inside a living magazine. Every ryokan and local guide
              was extraordinary.”
            </p>
            <footer className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
              <span className="font-title text-body-md font-semibold text-light-tertiary">Marcus Vance</span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">Japan · 2026</span>
            </footer>
          </blockquote>

          <blockquote className="bg-light-surface-container-lowest rounded-lg p-gutter-lg border border-light-outline-variant flex flex-col justify-between gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              “From the overwater villa in the Maldives to the reefs of Nusa Penida, every single detail felt bespoke
              and effortless.”
            </p>
            <footer className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
              <span className="font-title text-body-md font-semibold text-light-primary">Priya Nair</span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">Maldives · 2026</span>
            </footer>
          </blockquote>
        </div>
      </section>

      <FaqSection heading="Frequently Asked Questions" items={ROUTE_SEO.home.faqs} className="pt-0" />

      {/* 10. NEWSLETTER SUBSCRIPTION */}
      <section className="max-w-5xl mx-auto px-gutter-md lg:px-page-margin pb-section">
        <div className="rounded-xl p-gutter-xl bg-light-surface-container border border-light-secondary/40 shadow-lg flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
          <div className="max-w-md">
            <p className="font-mono text-mono-sm text-light-secondary uppercase mb-gutter-xs">
              The Monthly Dispatch
            </p>
            <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-xs">
              Join the WANDERLUST Journal
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Receive private island openings, seasonal flight routes, and new 3D destination drops.
            </p>
          </div>
          <form
            onSubmit={handleNewsletterSubmit}
            className="w-full md:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="explorer@wanderlust.travel"
              aria-label="Email address for newsletter"
              className="rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline px-gutter-lg py-gutter-sm font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary min-w-[240px]"
            />
            <button
              type="submit"
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-tertiary text-light-on-primary font-label text-label-lg hover:scale-105 transition-transform duration-state-change cursor-pointer whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
        {newsletterStatus && (
          <p className="mt-gutter-sm text-center font-label text-label-sm text-light-secondary">
            {newsletterStatus}
          </p>
        )}
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery preview"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-deep-navy/90 backdrop-blur-md flex items-center justify-center p-gutter-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full bg-light-surface-container-lowest rounded-xl overflow-hidden border border-light-outline-variant shadow-2xl"
          >
            <div className="relative h-[420px] bg-deep-navy">
              <ResilientImage
                src={GALLERY_ITEMS[lightboxIndex].src}
                alt={GALLERY_ITEMS[lightboxIndex].alt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-deep-navy/85 text-dark-on-surface flex items-center justify-center border border-dark-outline-variant hover:border-turquoise cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div>
                <p className="font-title text-title-md text-light-on-surface">{GALLERY_ITEMS[lightboxIndex].alt}</p>
                <p className="font-mono text-mono-sm text-light-secondary">
                  {GALLERY_ITEMS[lightboxIndex].caption}
                </p>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  className="px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length))
                  }
                  className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
