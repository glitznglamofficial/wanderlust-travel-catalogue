import { type FormEvent, useEffect, useState } from 'react';
import { FaqSection } from '../components/FaqSection';
import { ResilientImage } from '../components/ResilientImage';
import { ROUTE_PATHS, ROUTE_SEO } from '../data/seoConfig';
import { DISPATCH_STORIES, TRAVEL_PACKAGES } from '../data/wanderlustData';
import type { PackageFilter, PageRoute } from '../types';

interface TravelPackagesPageProps {
  selectedPackage: string;
  onSelectPackage: (value: string) => void;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

interface SavedProposal {
  id: string;
  packageName: string;
  email: string;
  submittedAt: string;
}

const PACKAGE_FILTERS: { id: PackageFilter; label: string }[] = [
  { id: 'all', label: 'All Packages' },
  { id: 'luxury', label: 'Luxury & Honeymoon' },
  { id: 'adventure', label: 'Adventure & Cultural' },
];

export function TravelPackagesPage({
  selectedPackage,
  onSelectPackage,
  onNavigate,
}: TravelPackagesPageProps) {
  const [pkgFilter, setPkgFilter] = useState<PackageFilter>('all');
  const [pkgInput, setPkgInput] = useState(selectedPackage);
  const [emailInput, setEmailInput] = useState('');
  const [reserveStatus, setReserveStatus] = useState<string | null>(null);
  const [recentProposals, setRecentProposals] = useState<SavedProposal[]>(() => {
    try {
      const raw = localStorage.getItem('wanderlust_proposals');
      return raw ? (JSON.parse(raw) as SavedProposal[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setPkgInput(selectedPackage);
  }, [selectedPackage]);

  const filteredPackages =
    pkgFilter === 'all'
      ? TRAVEL_PACKAGES
      : TRAVEL_PACKAGES.filter((pkg) => pkg.category === pkgFilter);

  const handleSelectItinerary = (selectValue: string) => {
    setPkgInput(selectValue);
    onSelectPackage(selectValue);
    document.getElementById('reservation-panel')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const pkg = pkgInput.trim() || 'Expedition';
    const email = emailInput.trim();
    if (!email) return;

    const newProposal: SavedProposal = {
      id: `${Date.now()}`,
      packageName: pkg,
      email,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const next = [newProposal, ...recentProposals].slice(0, 3);
    setRecentProposals(next);
    try {
      localStorage.setItem('wanderlust_proposals', JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }

    setReserveStatus(`Proposal queued for "${pkg}" — sent to ${email}.`);
    setEmailInput('');
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="max-w-2xl">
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
              <p className="font-mono text-mono-sm text-light-tertiary uppercase tracking-widest">
                Signature Itineraries · All-Inclusive
              </p>
            </div>
            <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-light-on-surface text-balance mb-gutter-sm">
              Popular Travel Packages
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Private transfers, architectural stays, and local expedition hosts—crafted down to the hour. Compare{' '}
              <a
                href="/destinations"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('destinations');
                }}
                className="text-light-primary underline decoration-light-primary/40 hover:decoration-light-primary"
              >
                curated destinations
              </a>{' '}
              or read our{' '}
              <a
                href="/stories"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('stories');
                }}
                className="text-light-primary underline decoration-light-primary/40 hover:decoration-light-primary"
              >
                field dispatches
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-sm" role="group" aria-label="Filter travel packages">
            {PACKAGE_FILTERS.map((filter) => {
              const active = pkgFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setPkgFilter(filter.id)}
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
        </div>
      </section>

      {/* Detailed Package Cards */}
      <section className="py-section max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          {filteredPackages.map((pkg, idx) => {
            const relatedStory = DISPATCH_STORIES.find((s) => s.pairedPackageId === pkg.id);
            return (
              <article
                key={pkg.id}
                className="bg-light-surface-container-lowest rounded-xl overflow-hidden border border-light-outline-variant flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="relative h-64 bg-deep-navy">
                    <ResilientImage
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackLabel={pkg.title}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding={idx === 0 ? 'sync' : 'async'}
                      fetchPriority={idx === 0 ? 'high' : undefined}
                    />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/40 to-transparent" />
                  <span className="absolute top-4 left-4 px-gutter-sm py-gutter-xs rounded-full bg-deep-navy/85 border border-turquoise/50 font-mono text-mono-sm text-dark-secondary">
                    {pkg.duration}
                  </span>
                  <span className="absolute bottom-4 right-4 font-headline text-headline-lg-mobile text-dark-on-surface tabular-nums">
                    {pkg.price}
                  </span>
                </div>
                <div className="p-gutter-xl flex flex-col gap-gutter-md">
                  <div>
                    <p className={`font-label text-label-sm mb-gutter-xs ${pkg.badgeColorClass}`}>{pkg.badgeText}</p>
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      <a
                        href="#reservation-panel"
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelectItinerary(pkg.selectValue);
                        }}
                        className="hover:text-light-primary transition-colors"
                      >
                        {pkg.title}
                      </a>
                    </h2>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">{pkg.detailedSummary}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant font-body text-body-md text-light-on-surface-variant">
                    {pkg.inclusions.map((item) => (
                      <li key={item} className="flex items-center gap-gutter-xs">
                        <span className="material-symbols-outlined text-light-secondary text-body-lg" aria-hidden="true">
                          check_circle
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-gutter-xl pb-gutter-xl flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => handleSelectItinerary(pkg.selectValue)}
                  className="w-full py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:scale-[1.01] transition-transform duration-state-change cursor-pointer"
                >
                  Select This Itinerary
                </button>
                {relatedStory && (
                  <a
                    href={ROUTE_PATHS[relatedStory.route]}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(relatedStory.route);
                    }}
                    className="text-center font-label text-label-sm text-light-secondary hover:underline"
                  >
                    Read the {pkg.destination} Field Dispatch →
                  </a>
                )}
              </div>
            </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Concierge Reservation Panel */}
      <section id="reservation-panel" className="max-w-5xl mx-auto px-gutter-md lg:px-page-margin pb-section">
        <div className="rounded-xl p-gutter-xl bg-light-surface-container border border-light-secondary/40 shadow-lg flex flex-col gap-gutter-lg">
          <div>
            <p className="font-mono text-mono-sm text-light-secondary uppercase mb-gutter-xs">Concierge Request</p>
            <h2 className="font-headline text-headline-md text-light-on-surface">Reserve Your Expedition</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Select any package above or customize your dates below for a 24-hour bespoke proposal.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-end">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">Selected Package</span>
              <input
                type="text"
                value={pkgInput}
                onChange={(e) => setPkgInput(e.target.value)}
                className="rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface px-gutter-md py-gutter-sm font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">Preferred Email</span>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="explorer@wanderlust.travel"
                className="rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface px-gutter-md py-gutter-sm font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
            <button
              type="submit"
              className="h-10 px-gutter-lg rounded-full bg-light-tertiary text-light-on-primary font-label text-label-lg hover:scale-105 transition-transform duration-state-change cursor-pointer whitespace-nowrap"
            >
              Request Proposal
            </button>
          </form>
          {reserveStatus && (
            <p className="font-label text-label-sm text-light-secondary">{reserveStatus}</p>
          )}
          {recentProposals.length > 0 && (
            <div className="pt-gutter-md border-t border-light-outline-variant/60 flex flex-col gap-gutter-xs">
              <p className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Recent Proposal Inquiries
              </p>
              <div className="flex flex-col gap-gutter-xs">
                {recentProposals.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-gutter-sm text-body-md font-body text-light-on-surface"
                  >
                    <span>{item.packageName}</span>
                    <span className="font-mono text-mono-sm text-light-secondary">
                      {item.email} · {item.submittedAt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <FaqSection heading="Travel Package Questions" items={ROUTE_SEO.packages.faqs} />
    </>
  );
}
