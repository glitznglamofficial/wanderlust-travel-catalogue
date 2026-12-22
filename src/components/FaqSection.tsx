import type { FaqItem } from '../data/seoConfig';

interface FaqSectionProps {
  eyebrow?: string;
  heading: string;
  items: FaqItem[];
  className?: string;
}

export function FaqSection({
  eyebrow = 'Travel Questions · FAQ',
  heading,
  items,
  className = '',
}: FaqSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label={heading}
      className={`max-w-5xl mx-auto px-gutter-md lg:px-page-margin py-section ${className}`}
    >
      <div className="mb-gutter-xl">
        <p className="font-mono text-mono-sm text-light-secondary uppercase tracking-widest mb-gutter-xs">
          {eyebrow}
        </p>
        <h2 className="font-headline text-display-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
          {heading}
        </h2>
      </div>

      <div className="flex flex-col gap-gutter-sm">
        {items.map((item) => (
          <details
            key={item.question}
            className="group bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-lg open:border-light-primary/50 transition-colors"
          >
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface min-h-[44px]">
              <h3>{item.question}</h3>
              <span
                className="material-symbols-outlined text-light-primary shrink-0 transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                add
              </span>
            </summary>
            <p className="mt-gutter-sm pt-gutter-sm border-t border-light-outline-variant/60 font-body text-body-md text-light-on-surface-variant leading-relaxed">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
