import { FaqSection } from '../components/FaqSection';
import { ResilientImage } from '../components/ResilientImage';
import { ROUTE_PATHS, ROUTE_SEO, TRUSTED_EXTERNAL_RESOURCES } from '../data/seoConfig';
import { DISPATCH_STORIES, IMAGES, TRAVEL_PACKAGES } from '../data/wanderlustData';
import type { PageRoute } from '../types';

interface DispatchPageProps {
  dispatchId: 'zermatt' | 'bali' | 'japan';
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onSelectPackage: (packageSelectValue: string) => void;
}

interface DispatchDetailContent {
  leadParagraph: string;
  sections: {
    heading: string;
    paragraphs: string[];
    figure?: {
      src: string;
      alt: string;
      caption: string;
    };
  }[];
  quote: {
    text: string;
    note: string;
    borderColorClass: string;
    noteColorClass: string;
  };
  schedule?: {
    time: string;
    timeColorClass: string;
    title: string;
    description: string;
  }[];
  dossier: { label: string; value: string }[];
}

const DISPATCH_DETAILS: Record<'zermatt' | 'bali' | 'japan', DispatchDetailContent> = {
  zermatt: {
    leadParagraph:
      'There is a twenty-minute window in Zermatt—just after 5:50 AM in late autumn—when the village is still completely silent. No electric taxis hum along Bahnhofstrasse; only the Vispa river rushing over granite boulders breaks the stillness. High above the timber eaves, the eastern face of the Matterhorn ignites in a narrow band of coral and amber long before sunlight reaches the valley floor.',
    sections: [
      {
        heading: 'I. The First Steel Climb to Gornergrat',
        paragraphs: [
          'Most visitors board the Gornergrat cogwheel railway mid-morning, sharing panoramic windows with ski groups. Instead, we stepped onto the 7:00 AM maintenance-adjacent carriage as frost feathered the pine needles along Riffelalp. Every hundred vertical meters stripped away another layer of valley mist until twenty-nine four-thousand-meter peaks stood razor-sharp against cobalt sky.',
          'At Rotenboden, we stepped off onto packed snow and walked ten minutes down to Riffelsee. When the alpine wind drops below three knots, the glacial tarn turns into liquid obsidian, doubling the pyramid of the Matterhorn in near-perfect symmetry. Wait until the sun clears the Monte Rosa massif at 7:42 AM for warm contrast across the snowfields.',
        ],
      },
      {
        heading: 'II. Wood-Fired Kitchens in Findeln',
        paragraphs: [
          'Descending on foot toward the hamlet of Findeln, the trail winds through larch groves that turn molten gold every October. Tucked beside weathered seventeenth-century grain stores—balanced on mushroom-shaped slate discs to keep out alpine mice—sit three of Switzerland’s finest mountain kitchens.',
          'Order the slow-braised Valais lamb with saffron risotto and a glass of crisp Petite Arvine grown on the terraced cliffs of Sion below. From the sun terrace, the Matterhorn frames every course without a single power line in sight.',
        ],
        figure: {
          src: IMAGES.expMountains,
          alt: 'Hiker viewpoint along the Sunnegga to Findeln alpine ridge above clouds in Zermatt at dawn',
          caption: 'Dawn traverse along the high ridge connecting Sunnegga and Findeln above the morning cloud inversion.',
        },
      },
      {
        heading: 'III. Thermal Stillness & Nightfall',
        paragraphs: [
          'By late afternoon, temperatures plunge below freezing and the valley exhales woodsmoke. The ideal close to a ridge day is an hour in an outdoor cedar-and-slate thermal pool heated to 38°C while alpenglow fades into deep navy. Afterward, stroll the car-free lanes of Hinterdorf where black-stained larch barns date back to 1540.',
        ],
      },
    ],
    quote: {
      text: '“At 3,100 meters, silence is not the absence of sound—it is the clarity of hearing ice shift two valleys away.”',
      note: 'FIELD NOTE · GORNERGRAT RIDGE, ELEV. 3,089M',
      borderColorClass: 'border-light-primary',
      noteColorClass: 'text-light-secondary',
    },
    schedule: [
      {
        time: '05:50 – 06:30',
        timeColorClass: 'text-light-primary',
        title: 'Kirchbrücke Bridge',
        description: 'First coral alpenglow on the east face before village traffic wakes.',
      },
      {
        time: '07:00 – 09:00',
        timeColorClass: 'text-light-secondary',
        title: 'Riffelsee Mirror',
        description: 'Early Gornergrat train for windless Matterhorn reflections.',
      },
      {
        time: '12:30 – 14:30',
        timeColorClass: 'text-light-tertiary',
        title: 'Findeln Terrace',
        description: 'Wood-fired Valais lunch overlooking the Theodul Glacier.',
      },
      {
        time: '17:00 – 19:00',
        timeColorClass: 'text-light-primary',
        title: 'Thermal Sanctuary',
        description: 'Steaming outdoor slate pools under emerging alpine stars.',
      },
    ],
    dossier: [
      { label: 'Elevation Range', value: '1,620m – 3,883m' },
      { label: 'Best Months', value: 'Jun–Oct · Dec–Mar' },
      { label: 'Rail Access', value: 'Glacier Express' },
    ],
  },
  bali: {
    leadParagraph:
      'To understand Bali beyond its coastal clubs, wake before the roosters in Sayan. As night-blooming jasmine cools the air, the Ayung river valley fills with a low white tide of river mist. From a cantilevered bamboo pavilion suspended above the canopy, you watch the volcanic cone of Mount Agung catch its first violet rim of daylight.',
    sections: [
      {
        heading: 'I. The Living Geometry of the Subak',
        paragraphs: [
          'For over a thousand years, Bali’s emerald terraces have been governed by the subak—a cooperative water-temple irrigation system recognized as a living philosophical landscape. Walking the narrow clay bunds north of Tegallalang at dawn means having the entire amphitheater of rice paddies to yourself, accompanied only by the rhythmic splash of bamboo water chutes and distant gamelan rehearsals.',
          'Afterwards, pause at a small family roastery in Kintamani for single-origin Arabica brewed over volcanic spring water, paired with warm black-rice pudding and grated coconut.',
        ],
      },
      {
        heading: 'II. Bamboo Architecture & Sacred Springs',
        paragraphs: [
          'Central Bali has quietly become a global laboratory for structural bamboo engineering. Master carpenters bend cured petung bamboo into sweeping vaulted roofs with zero steel fasteners, allowing trade winds to cool open-air living rooms naturally.',
          'Midday is reserved for Tirta Empul or a quieter forest spring near Sebatu, where cold mountain water pours from moss-covered stone spouts into clear koi pools beneath towering banyan roots.',
        ],
        figure: {
          src: IMAGES.expTropical,
          alt: 'Turquoise lagoon framed by limestone cliffs at Nusa Penida',
          caption: 'Afternoon anchorage off Nusa Penida’s limestone sea cliffs after crossing the Badung Strait.',
        },
      },
      {
        heading: 'III. Crossing to Nusa Penida’s Reefs',
        paragraphs: [
          'Pair three days in the Ubud highlands with two days on the water. Boarding a private catamaran from Sanur at 8:00 AM puts you over Crystal Bay and Manta Point before midday swells build—slipping into electric-blue water beside reef manta rays and towering limestone cliffs.',
        ],
      },
    ],
    quote: {
      text: '“Every terrace is a mirror for the sky; when the paddy is flooded before planting, you walk between two horizons.”',
      note: 'FIELD NOTE · SAYAN RIDGE, CENTRAL UBUD',
      borderColorClass: 'border-light-tertiary',
      noteColorClass: 'text-light-tertiary',
    },
    dossier: [
      { label: 'Climate', value: '26°C – 30°C Tropical' },
      { label: 'Dry Season', value: 'Apr – Oct' },
      { label: 'Sea Crossing', value: '45 min to Penida' },
    ],
  },
  japan: {
    leadParagraph:
      'Kyoto rewards early risers and late-night walkers. Between 10:00 AM and 4:00 PM, its famous temple approaches hum with day-trippers; before 7:00 AM and after dusk, the city returns to temple bells, damp cedar, and the soft shuffle of wooden geta sandals across wet slate.',
    sections: [
      {
        heading: 'I. Higashiyama After the Rain',
        paragraphs: [
          'Starting at Yasaka Pagoda just after sundown, paper lanterns cast warm pools of amber along Ninenzaka’s stone steps. Step off the main lane into a seven-seat machiya townhouse where a master ceramicist serves seasonal kaiseki on hand-thrown Shigaraki stoneware—each course mirroring the exact week of Japan’s 72 micro-seasons.',
          'The next morning, ride the first train west to Arashiyama. Walk past Tenryu-ji’s moss garden into the bamboo grove while mist still clings to the canopy and shafted sunlight slices between green stalks.',
        ],
      },
      {
        heading: 'II. Tea Houses of Uji & Cedar Baths in Hakone',
        paragraphs: [
          'Twenty minutes south of Kyoto, the Uji River mist nourishes Japan’s oldest shade-grown tencha tea fields. Here, fourteenth-generation tea masters stone-mill ceremonial matcha to order before you board the Shinkansen Green Car bound east toward Odawara and Hakone.',
          'In Hakone, hinoki cypress soaking tubs fed by geothermal volcanic springs look straight across Lake Ashi toward Mount Fuji. At dawn, the snow-capped cone floats above the cedar ridgeline like an ink-wash painting come to life.',
        ],
        figure: {
          src: IMAGES.expCultural,
          alt: 'Lantern-lit historic stone street in Kyoto at dusk',
          caption: 'Dusk settling over Kyoto’s preserved machiya timber facades before evening tea service.',
        },
      },
    ],
    quote: {
      text: '“In Kyoto, luxury is measured in negative space—the quiet pause between sliding a shoji screen and hearing the garden fountain.”',
      note: 'FIELD NOTE · HIGASHIYAMA WARD, KYOTO',
      borderColorClass: 'border-light-primary',
      noteColorClass: 'text-light-primary',
    },
    dossier: [
      { label: 'Route', value: 'Kyoto → Uji → Hakone' },
      { label: 'Peak Seasons', value: 'Mar–May · Oct–Nov' },
      { label: 'Rail Pass', value: 'Shinkansen Green Car' },
    ],
  },
};

export function DispatchPage({ dispatchId, onNavigate, onSelectPackage }: DispatchPageProps) {
  const story = DISPATCH_STORIES.find((s) => s.id === dispatchId) ?? DISPATCH_STORIES[0];
  const detail = DISPATCH_DETAILS[dispatchId];
  const pairedPackage =
    TRAVEL_PACKAGES.find((p) => p.id === story.pairedPackageId) ?? TRAVEL_PACKAGES[0];
  const siblingStories = DISPATCH_STORIES.filter((s) => s.id !== dispatchId);
  const externalResource =
    dispatchId === 'zermatt'
      ? TRUSTED_EXTERNAL_RESOURCES.switzerland
      : dispatchId === 'bali'
        ? TRUSTED_EXTERNAL_RESOURCES.bali
        : TRUSTED_EXTERNAL_RESOURCES.japan;

  const handleBookJourney = () => {
    onSelectPackage(pairedPackage.selectValue);
    onNavigate('packages', 'reservation-panel');
  };

  return (
    <>
      {/* Full-Bleed Article Hero */}
      <section className="relative bg-deep-navy py-section overflow-hidden">
        <ResilientImage
          src={story.image}
          alt={story.imageAlt}
          className="absolute inset-0 w-full h-full object-cover opacity-70"
          fallbackLabel={story.title}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/75 to-deep-navy/40" />
        <div className="relative z-10 max-w-5xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-md pt-gutter-xl">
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
            <a
              href="/stories"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('stories');
              }}
              className="font-mono text-mono-sm text-dark-secondary hover:underline cursor-pointer whitespace-nowrap"
            >
              ← Back to Travel Journal
            </a>
            <span className="font-mono text-mono-sm text-dark-on-surface-variant">·</span>
            <span className="font-mono text-mono-sm text-dark-tertiary">
              {story.country} · {story.readTime}
            </span>
            <span className="font-mono text-mono-sm text-dark-on-surface-variant">·</span>
            <span className="font-mono text-mono-sm text-dark-secondary">{story.coordinates}</span>
          </div>
          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-dark-on-surface text-balance">
            {story.title}
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-3xl text-pretty">
            {story.excerpt}
          </p>
          <div className="flex items-center gap-gutter-md pt-gutter-sm">
            <div
              className={`w-10 h-10 rounded-full border flex items-center justify-center font-title font-semibold ${story.authorAvatarClasses}`}
            >
              {story.authorInitials}
            </div>
            <div>
              <p className="font-title text-body-md text-dark-on-surface font-semibold">{story.author}</p>
              <p className="font-mono text-mono-sm text-dark-on-surface-variant">
                {story.authorRole} · {story.dispatchNumber}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Long-Form Editorial Body + Sticky Sidebar */}
      <article className="py-section max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
        <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
          <p className="font-body text-body-lg text-light-on-surface leading-relaxed">{detail.leadParagraph}</p>

          {detail.sections.map((section, idx) => (
            <div key={section.heading} className="flex flex-col gap-gutter-xl">
              <section className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  {section.heading}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {section.paragraphs[0]}
                </p>
                {section.figure && (
                  <figure className="flex flex-col gap-gutter-xs my-gutter-sm">
                    <ResilientImage
                      src={section.figure.src}
                      alt={section.figure.alt}
                      className="w-full h-96 object-cover rounded-xl border border-light-outline-variant"
                    />
                    <figcaption className="font-mono text-mono-sm text-light-on-surface-variant">
                      {section.figure.caption}
                    </figcaption>
                  </figure>
                )}
                {section.paragraphs[1] && (
                  <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                    {section.paragraphs[1]}
                  </p>
                )}
              </section>

              {idx === 0 && (
                <blockquote
                  className={`border-l-4 ${detail.quote.borderColorClass} pl-gutter-lg py-gutter-sm bg-light-surface-container-low rounded-r-lg pr-gutter-lg`}
                >
                  <p className="font-headline italic text-headline-md text-light-on-surface mb-gutter-xs">
                    {detail.quote.text}
                  </p>
                  <footer className={`font-mono text-mono-sm ${detail.quote.noteColorClass}`}>
                    {detail.quote.note}
                  </footer>
                </blockquote>
              )}
            </div>
          ))}

          {detail.schedule && (
            <section className="bg-light-surface-container-low rounded-xl p-gutter-xl border border-light-outline-variant flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-light-on-surface">Golden-Hour Timing Blueprint</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {detail.schedule.map((slot) => (
                  <div
                    key={slot.time}
                    className="bg-light-surface-container-lowest p-gutter-md rounded-lg border border-light-outline-variant"
                  >
                    <p className={`font-mono text-mono-sm mb-gutter-xs ${slot.timeColorClass}`}>{slot.time}</p>
                    <p className="font-title text-title-md text-light-on-surface mb-gutter-xs">{slot.title}</p>
                    <p className="font-body text-body-md text-light-on-surface-variant">{slot.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sticky Editorial Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest rounded-xl p-gutter-lg border border-light-outline-variant flex flex-col gap-gutter-md">
            <p className="font-mono text-mono-sm text-light-secondary uppercase">Dispatch Dossier</p>
            <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-sm">
              {detail.dossier.map((item) => (
                <div key={item.label} className="flex justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-on-surface-variant">{item.label}</span>
                  <span className="font-mono text-mono-sm text-light-on-surface text-right">{item.value}</span>
                </div>
              ))}
            </div>
            <a
              href={externalResource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pt-gutter-sm border-t border-light-outline-variant font-label text-label-sm text-light-primary hover:underline"
            >
              {externalResource.label} ↗
            </a>
            <a
              href="/destinations"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('destinations');
              }}
              className="font-label text-label-sm text-light-secondary hover:underline"
            >
              Explore All Destinations →
            </a>
          </div>

          <div className="bg-light-surface-container rounded-xl p-gutter-lg border border-light-secondary/40 flex flex-col gap-gutter-md">
            <p className="font-mono text-mono-sm text-light-tertiary uppercase">Paired Expedition</p>
            <h3 className="font-headline text-headline-md text-light-on-surface">
              <a
                href="/packages#reservation-panel"
                onClick={(e) => {
                  e.preventDefault();
                  handleBookJourney();
                }}
                className="hover:text-light-primary transition-colors"
              >
                {pairedPackage.title}
              </a>
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">{pairedPackage.detailedSummary}</p>
            <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
              <span className="font-title text-title-lg text-light-tertiary tabular-nums">{pairedPackage.price}</span>
              <a
                href="/packages#reservation-panel"
                aria-label={`Book the ${pairedPackage.title} expedition`}
                onClick={(e) => {
                  e.preventDefault();
                  handleBookJourney();
                }}
                className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:scale-105 transition-transform duration-state-change cursor-pointer whitespace-nowrap"
              >
                Book Journey
              </a>
            </div>
          </div>
        </aside>
      </article>

      <FaqSection
        eyebrow="Field Guide Questions"
        heading={`Frequently Asked Questions: ${story.country.charAt(0) + story.country.slice(1).toLowerCase()}`}
        items={ROUTE_SEO[story.route].faqs}
        className="pt-0"
      />

      {/* Continue Reading */}
      <section className="bg-light-surface-container-low py-section border-t border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Continue Reading
            </h2>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="/stories"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('stories');
                }}
                className="font-label text-label-sm text-light-secondary hover:underline cursor-pointer whitespace-nowrap"
              >
                ← Back to Travel Journal
              </a>
              <span className="font-mono text-mono-sm text-light-outline" aria-hidden="true">
                ·
              </span>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home', 'home');
                }}
                className="font-label text-label-sm text-light-primary hover:underline cursor-pointer whitespace-nowrap"
              >
                ← Back to Home
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {siblingStories.map((sibling) => (
              <a
                key={sibling.id}
                href={ROUTE_PATHS[sibling.route]}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(sibling.route);
                }}
                className="group text-left bg-light-surface-container-lowest rounded-xl overflow-hidden border border-light-outline-variant flex flex-col sm:flex-row cursor-pointer hover:border-light-primary transition-colors"
              >
                <ResilientImage
                  src={sibling.image}
                  alt={sibling.imageAlt}
                  className="w-full sm:w-44 h-44 sm:h-auto object-cover shrink-0"
                />
                <div className="p-gutter-lg flex flex-col justify-between gap-gutter-sm">
                  <span className={`font-mono text-mono-sm ${sibling.tagColorClass}`}>
                    {sibling.country} · {sibling.readTime}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary">
                    {sibling.title}
                  </h3>
                  <span className="font-label text-label-sm text-light-secondary">
                    Read {sibling.country.charAt(0) + sibling.country.slice(1).toLowerCase()} Guide →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
