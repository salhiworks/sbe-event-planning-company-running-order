import { useState, type ReactNode } from 'react';
import { currencyExponent, formatMoney, type Business, type ProjectImage, type ProjectSummary, type Service } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { coverImage, emphasis, imagePairs, list, monthLabel, paragraphs, text } from '../site/model';
import type { PhotoId } from '../site/photos.generated';
import { BundledPicture, MediaPicture } from './Picture';

/** The bundled photograph for each of the six default services (used until the owner uploads one). */
export const SERVICE_PHOTOS: Record<string, PhotoId> = {
  'full-planning': 'planner',
  'partial-planning': 'round-table',
  'on-the-day': 'lighting-candle',
  'design-styling': 'bouquet',
  'venue-search': 'empty-hall',
  'planning-session': 'swatches',
};

export function ServiceImage({ service, sizes, priority, className }: { service: Service; sizes: string; priority?: boolean; className?: string }) {
  if (service.image) return <MediaPicture image={service.image} sizes={sizes} priority={priority} className={className} />;
  const bundled = SERVICE_PHOTOS[service.slug];
  return bundled ? <BundledPicture id={bundled} sizes={sizes} priority={priority} className={className} /> : <div className={`${className ?? ''} picture-blank`} aria-hidden="true" />;
}

/** "From £450", or null without a price or a currency. */
export function priceOf(service: Service, business: Business): string | null {
  if (service.startingPriceMinor === null || !business.currency) return null;
  const major = service.startingPriceMinor / 10 ** currencyExponent(business.currency);
  const label = Number.isInteger(major)
    ? new Intl.NumberFormat(business.locale || 'en-GB', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(major)
    : formatMoney(service.startingPriceMinor, business.currency, business.locale);
  return `From ${label}`;
}

/** "Every good evening has a *running order.*" → the asterisked words set apart. */
export function Headline({ text: value }: { text: string }) {
  return (
    <>
      {emphasis(value).map((part, i) => (part.em ? <em key={i}>{part.text}</em> : <span key={i}>{part.text}</span>))}
    </>
  );
}

/** A section's cue: its clock time in the display face, and its name. */
export function CueKicker({ time, label }: { time: string; label: string }) {
  return (
    <p className="cue-kicker">
      <span className="cue-time">{time}</span> {label}
    </p>
  );
}

/** The services as a dinner menu: each a course, its summary and how it is priced. */
export function MenuCard({ services, headingLevel = 3 }: { services: Service[]; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  if (!services.length) return <p className="empty">Services will appear here once they are published.</p>;
  return (
    <ol className="menu-courses">
      {services.map((s, i) => {
        const price = priceOf(s, data.business);
        return (
          <li key={s.slug} className="menu-course">
            <span className="menu-course-no" aria-hidden="true">
              {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i] ?? i + 1}
            </span>
            <Heading className="menu-course-name">
              <a href={href(`/services/${s.slug}/`)}>{s.name}</a>
            </Heading>
            {s.summary ? <p className="menu-course-summary">{s.summary}</p> : null}
            <p className="menu-course-price">{price ?? s.priceNote ?? 'Ask for a proposal'}</p>
          </li>
        );
      })}
    </ol>
  );
}

export function ProjectMeta({ project }: { project: ProjectSummary }) {
  const { data } = useSite();
  const month = monthLabel(project.completedMonth, data.business.locale);
  const parts = [project.place, month].filter(Boolean);
  return parts.length ? <p className="meta">{parts.join(' · ')}</p> : null;
}

export function ProjectTile({ project, sizes, large = false, headingLevel = 3 }: { project: ProjectSummary; sizes: string; large?: boolean; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  const cover = coverImage(project);
  const hasPair = imagePairs(project.images).pairs.length > 0;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className={`project-tile${large ? ' project-tile--large' : ''}`}>
      <a href={href(`/projects/${project.slug}/`)} className="project-tile-link">
        <div className="project-tile-image">
          {cover ? <MediaPicture image={cover} sizes={sizes} alt="" /> : <div className="picture-blank" aria-hidden="true" />}
          <span className="project-tile-tags" aria-hidden="true">
            {hasPair ? <span className="tag">Before / after</span> : null}
            {data.mode !== 'live' ? <span className="tag">Demonstration</span> : null}
          </span>
        </div>
        <Heading className="project-tile-title">{project.title}</Heading>
      </a>
      <ProjectMeta project={project} />
      {project.services.length ? <p className="project-tile-services">{project.services.map((s) => s.name).join(' · ')}</p> : null}
    </article>
  );
}

/**
 * Before and after, side by side as built. Once the page is interactive it
 * becomes one frame with a slider (a native range input: keyboard and
 * screen reader friendly). Only for a genuine pair the owner uploads.
 */
export function BeforeAfter({ before, after, sizes }: { before: ProjectImage; after: ProjectImage; sizes: string }) {
  const mounted = useMounted();
  const [split, setSplit] = useState(50);
  if (!mounted) {
    return (
      <div className="before-after before-after--static">
        <figure>
          <MediaPicture image={before} sizes={sizes} />
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <MediaPicture image={after} sizes={sizes} />
          <figcaption>After</figcaption>
        </figure>
      </div>
    );
  }
  return (
    <figure className="before-after before-after--slider" style={{ ['--split' as string]: `${split}%` }}>
      <div className="before-after-frame">
        <MediaPicture image={after} sizes={sizes} className="before-after-after" />
        <MediaPicture image={before} sizes={sizes} className="before-after-before" />
        <span className="before-after-label before-after-label--before" aria-hidden="true">
          Before
        </span>
        <span className="before-after-label before-after-label--after" aria-hidden="true">
          After
        </span>
        <span className="before-after-handle" aria-hidden="true" />
      </div>
      <label className="before-after-control">
        <span className="visually-hidden">Compare before and after: percentage of the before photo shown</span>
        <input type="range" min={0} max={100} step={1} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-valuetext={`${split}% before, ${100 - split}% after`} />
      </label>
      <figcaption className="visually-hidden">
        Before: {before.alt}. After: {after.alt}.
      </figcaption>
    </figure>
  );
}

/** The process, as numbered cues from a first message to the morning after. */
export function Process({ kicker }: { kicker?: { time: string; label: string } }) {
  const { data } = useSite();
  const steps = list<{ title?: string; body?: string }>(data.values, 'process.steps').filter((s) => (s.title ?? '').trim());
  if (!steps.length) return null;
  return (
    <div className="process">
      <div className="section-head">
        {kicker ? <CueKicker {...kicker} /> : null}
        <h2 id="process-title" className="display section-title">
          {text(data.values, 'process.title') || 'From a first message to the morning after'}
        </h2>
      </div>
      <ol className="process-steps" aria-labelledby="process-title">
        {steps.map((s, i) => (
          <li key={i} className="process-step">
            <span className="process-number" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3>{s.title}</h3>
            {s.body ? <p>{s.body}</p> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Plain words: what a request is and is not (a date is not a booking; no payment here…). */
export function Plainly({ compact = false }: { compact?: boolean }) {
  const { data } = useSite();
  const items = list<{ title?: string; body?: string }>(data.values, 'home.plainItems').filter((i) => (i.title ?? '').trim());
  if (!items.length) return null;
  const id = compact ? 'plainly-aside' : 'plainly-title';
  return (
    <section className={`plainly${compact ? ' plainly--compact' : ''}`} aria-labelledby={id}>
      <h2 id={id} className={compact ? 'aside-title' : 'display plainly-title'}>
        {text(data.values, 'home.plainTitle') || 'Plainly'}
      </h2>
      <dl className="plainly-list">
        {items.map((i, n) => (
          <div key={n}>
            <dt>{i.title}</dt>
            {i.body ? <dd>{i.body}</dd> : null}
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Faq({ headingId = 'faq-title' }: { headingId?: string }) {
  const { data } = useSite();
  const items = list<{ question?: string; answer?: string }>(data.values, 'faq.items').filter((q) => (q.question ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section faq" aria-labelledby={headingId}>
      <div className="section-head">
        <h2 id={headingId} className="display section-title">
          {text(data.values, 'faq.title') || 'Questions'}
        </h2>
      </div>
      <div className="faq-list">
        {items.map((q, i) => (
          <details key={i} className="faq-item">
            <summary>{q.question}</summary>
            {paragraphs(q.answer ?? '').map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}

/** Carriages: the closing call, on the midnight ground. */
export function ClosingBand({ title, body, service, kicker = true }: { title?: string; body?: string; service?: string; kicker?: boolean }) {
  const { data } = useSite();
  const href = useHref();
  const heading = title ?? text(data.values, 'home.closingTitle');
  const text_ = body ?? text(data.values, 'home.closingBody');
  return (
    <section className="closing" id="carriages" aria-labelledby="closing-title">
      <div className="closing-inner">
        {kicker ? <CueKicker time="00:00" label="Carriages" /> : null}
        <h2 id="closing-title" className="display closing-title">
          {heading || 'Tell us about the evening you have in mind.'}
        </h2>
        <div className="closing-side">
          {text_ ? <p>{text_}</p> : null}
          <a className="button button--candle button--large" href={href(service ? `/quote/?service=${encodeURIComponent(service)}` : '/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Plan an event'}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, intro, children, time }: { eyebrow?: ReactNode; title: ReactNode; intro?: string; children?: ReactNode; time?: string }) {
  return (
    <header className="page-head">
      {eyebrow ? (
        <p className="cue-kicker">
          {time ? <span className="cue-time">{time}</span> : null} {eyebrow}
        </p>
      ) : null}
      <h1 className="display page-title">{title}</h1>
      {intro ? <p className="page-intro">{intro}</p> : null}
      {children}
    </header>
  );
}
