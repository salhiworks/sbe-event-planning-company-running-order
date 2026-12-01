import { useState } from 'react';
import { useHref, useMounted, useSite } from '../site/context';
import { flag, image, imagePairs, list, monthLabel, paragraphs, splitDescription, text } from '../site/model';
import { scopeOfService } from '../site/running-order';
import { BundledPicture, MediaPicture } from '../components/Picture';
import { BeforeAfter, ClosingBand, CueKicker, Faq, MenuCard, PageHead, Plainly, Process, ProjectTile, ServiceImage, priceOf } from '../components/Blocks';
import { Hero } from '../components/Hero';
import { RunningOrder } from '../components/RunningOrder';
import { telHref } from '../components/Layout';

/** Service areas, set like a list of departures: the name, then its postcode districts. */
function AreaList({ headingId }: { headingId?: string }) {
  const { data } = useSite();
  if (!data.areas.length) return null;
  return (
    <ul className="area-list" aria-labelledby={headingId}>
      {data.areas.map((a) => (
        <li key={a.name}>
          <span className="area-name">{a.name}</span>
          {a.postcodePrefixes.length ? <span className="area-codes">{a.postcodePrefixes.join(' · ')}</span> : null}
        </li>
      ))}
    </ul>
  );
}

// ---- Home -------------------------------------------------------------------

export function HomePage() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const featured = data.projects.filter((p) => p.featured);
  const work = (featured.length ? featured : data.projects).slice(0, 3);
  return (
    <>
      <Hero />
      <section className="section arrivals" id="arrivals" aria-labelledby="arrivals-title">
        <div className="arrivals-text">
          <CueKicker time="17:30" label="Arrivals" />
          <h2 id="arrivals-title" className="display section-title arrivals-title">
            {text(v, 'home.arrivalsTitle') || 'We plan the evening, then we run it.'}
          </h2>
          {paragraphs(text(v, 'home.arrivalsBody')).map((p, i) => (
            <p key={i} className={i === 0 ? 'arrivals-lead' : undefined}>
              {p}
            </p>
          ))}
          <a className="link-arrow" href={href('/about/')}>
            About us
          </a>
        </div>
        <div className="arrivals-photos">
          <BundledPicture id="flutes" sizes="(min-width: 64em) 34vw, 80vw" className="arrivals-photo arrivals-photo--main" />
          <BundledPicture id="planner" sizes="(min-width: 64em) 22vw, 55vw" className="arrivals-photo arrivals-photo--small" />
        </div>
      </section>
      {flag(v, 'run.show') ? <RunningOrder kicker={{ time: '18:30', label: 'The running order' }} /> : null}
      <section className="section menu" id="menu" aria-labelledby="menu-title">
        <div className="menu-photo">
          <BundledPicture id="ranunculus" sizes="(min-width: 64em) 36vw, 100vw" />
        </div>
        <div className="menu-card">
          <CueKicker time="19:30" label="Dinner is served" />
          <h2 id="menu-title" className="display menu-title">
            {text(v, 'home.servicesTitle') || 'The menu'}
          </h2>
          {text(v, 'home.servicesIntro') ? <p className="menu-intro">{text(v, 'home.servicesIntro')}</p> : null}
          <MenuCard services={data.services} />
          <p className="menu-foot">
            <a className="link-arrow" href={href('/services/')}>
              Every service in full
            </a>
          </p>
        </div>
      </section>
      {work.length ? (
        <section className="section after-dark" id="after-dark" aria-labelledby="work-title">
          <div className="section-head section-head--split">
            <div>
              <CueKicker time="21:00" label="After dark" />
              <h2 id="work-title" className="display section-title">
                {text(v, 'home.workTitle') || 'Rooms, laid and lit'}
              </h2>
            </div>
            {text(v, 'home.workIntro') ? <p className="section-intro">{text(v, 'home.workIntro')}</p> : null}
          </div>
          <div className={`work-grid work-grid--${work.length}`}>
            {work.map((p, i) => (
              <ProjectTile key={p.slug} project={p} large={i === 0} sizes={i === 0 ? '(min-width: 64em) 52vw, 100vw' : '(min-width: 64em) 30vw, 100vw'} />
            ))}
          </div>
          {data.projects.length > work.length ? (
            <p className="section-more">
              <a className="link-arrow" href={href('/projects/')}>
                All events
              </a>
            </p>
          ) : null}
        </section>
      ) : null}
      <section className="section last-orders" id="last-orders" aria-label="How it works, plainly">
        <div className="last-orders-grid">
          <Process kicker={{ time: '22:30', label: 'Last orders' }} />
          <div className="last-orders-side">
            <BundledPicture id="disco-ball" sizes="(min-width: 64em) 26vw, 70vw" className="last-orders-photo" />
            <Plainly />
          </div>
        </div>
      </section>
      {data.areas.length ? (
        <section className="section home-time" id="home-time" aria-labelledby="home-time-title">
          <div className="home-time-text">
            <CueKicker time="23:30" label="Home time" />
            <h2 id="home-time-title" className="display section-title">
              {text(v, 'areas.title') || 'Where we work'}
            </h2>
            <AreaList headingId="home-time-title" />
            <a className="link-arrow" href={href('/areas/')}>
              Service areas
            </a>
          </div>
          <div className="home-time-photo">
            <BundledPicture id="london-dusk" sizes="(min-width: 64em) 50vw, 100vw" />
          </div>
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

// ---- Services ---------------------------------------------------------------

function ServiceRow({ index }: { index: number }) {
  const { data } = useSite();
  const href = useHref();
  const service = data.services[index]!;
  const price = priceOf(service, data.business);
  return (
    <article className={`service-row${index % 2 ? ' service-row--flip' : ''}`}>
      <ServiceImage service={service} sizes="(min-width: 64em) 44vw, 100vw" className="service-row-image" />
      <div className="service-row-text">
        <span className="service-row-no" aria-hidden="true">
          {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][index] ?? index + 1}
        </span>
        <h2 className="display service-row-title">
          <a href={href(`/services/${service.slug}/`)}>{service.name}</a>
        </h2>
        {service.summary ? <p className="service-row-summary">{service.summary}</p> : null}
        <dl className="spec">
          {price ? (
            <div>
              <dt>Price</dt>
              <dd>{price}</dd>
            </div>
          ) : null}
          {service.priceNote ? (
            <div>
              <dt>How it is priced</dt>
              <dd>{service.priceNote}</dd>
            </div>
          ) : null}
        </dl>
        <a className="link-arrow" href={href(`/services/${service.slug}/`)}>
          About {service.name.toLowerCase()}
        </a>
      </div>
    </article>
  );
}

export function ServicesPage() {
  const { data } = useSite();
  return (
    <>
      <PageHead eyebrow={text(data.values, 'home.servicesTitle') || 'The menu'} time="19:30" title="Services" intro={text(data.values, 'home.servicesIntro')} />
      <div className="service-rows">
        {data.services.map((s, i) => (
          <ServiceRow key={s.slug} index={i} />
        ))}
        {!data.services.length ? <p className="empty">Services will appear here once they are published.</p> : null}
      </div>
      {flag(data.values, 'run.show') ? <RunningOrder /> : null}
      <section className="section last-orders last-orders--page" aria-label="How it works">
        <Process />
      </section>
      <ClosingBand />
    </>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const { data } = useSite();
  const href = useHref();
  const service = data.services.find((s) => s.slug === slug);
  if (!service) return <NotFoundPage />;
  const price = priceOf(service, data.business);
  const { prose, included } = splitDescription(service.description);
  const related = data.projects.filter((p) => p.services.some((s) => s.slug === slug)).slice(0, 3);
  const others = data.services.filter((s) => s.slug !== slug);
  const scope = scopeOfService(slug);
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href={href('/services/')}>Services</a>
          </li>
          <li aria-current="page">{service.name}</li>
        </ol>
      </nav>
      <section className="service-hero" aria-labelledby="service-title">
        <div className="service-hero-text">
          <p className="cue-kicker">{text(data.values, 'brand.descriptor') || 'Services'}</p>
          <h1 id="service-title" className="display page-title">
            {service.name}
          </h1>
          {service.summary ? <p className="page-intro">{service.summary}</p> : null}
          <dl className="spec spec--large">
            {price ? (
              <div>
                <dt>Price</dt>
                <dd>{price}</dd>
              </div>
            ) : null}
            {service.priceNote ? (
              <div>
                <dt>How it is priced</dt>
                <dd>{service.priceNote}</dd>
              </div>
            ) : null}
          </dl>
          <a className="button button--accent button--large" href={href(`/quote/?service=${encodeURIComponent(service.slug)}`)}>
            Ask about {service.name.toLowerCase()}
          </a>
        </div>
        <div className="service-hero-image">
          <ServiceImage service={service} sizes="(min-width: 82em) 560px, (min-width: 48em) 44vw, 100vw" priority />
        </div>
      </section>
      {prose.length || included.length ? (
        <section className="section service-body" aria-label={`About ${service.name.toLowerCase()}`}>
          <div className="prose">
            {prose.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {included.length ? (
            <div className="included">
              <h2 className="included-title">Included</h2>
              <ul>
                {included.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}
      {scope && flag(data.values, 'run.show') ? <RunningOrder initialScope={scope} /> : null}
      {related.length ? (
        <section className="section" aria-labelledby="related-title">
          <div className="section-head">
            <h2 id="related-title" className="display section-title">
              {service.name}: examples
            </h2>
          </div>
          <div className="project-grid">
            {related.map((p) => (
              <ProjectTile key={p.slug} project={p} sizes="(min-width: 64em) 30vw, 100vw" />
            ))}
          </div>
        </section>
      ) : null}
      {others.length ? (
        <section className="section menu menu--others" aria-labelledby="others-title">
          <div className="menu-card menu-card--wide">
            <h2 id="others-title" className="display menu-title">
              Also on the menu
            </h2>
            <MenuCard services={others} />
          </div>
        </section>
      ) : null}
      <ClosingBand service={service.slug} />
    </>
  );
}

// ---- Projects ---------------------------------------------------------------

export function ProjectsPage() {
  const { data } = useSite();
  const mounted = useMounted();
  const [filter, setFilter] = useState<string | null>(null);
  const used = data.services.filter((s) => data.projects.some((p) => p.services.some((ps) => ps.slug === s.slug)));
  const shown = filter ? data.projects.filter((p) => p.services.some((s) => s.slug === filter)) : data.projects;
  return (
    <>
      <PageHead eyebrow="After dark" time="21:00" title={text(data.values, 'home.workTitle') || 'Rooms, laid and lit'} intro={text(data.values, 'home.workIntro')} />
      {mounted && used.length > 1 ? (
        <div className="filters" role="group" aria-label="Show events by service">
          <button type="button" className="chip" aria-pressed={filter === null} onClick={() => setFilter(null)}>
            All
          </button>
          {used.map((s) => (
            <button key={s.slug} type="button" className="chip" aria-pressed={filter === s.slug} onClick={() => setFilter(s.slug)}>
              {s.name}
            </button>
          ))}
        </div>
      ) : null}
      <p className="visually-hidden" role="status">
        {mounted ? `${shown.length} ${shown.length === 1 ? 'event' : 'events'} shown` : ''}
      </p>
      {shown.length ? (
        <div className="project-grid project-grid--page">
          {shown.map((p) => (
            <ProjectTile key={p.slug} project={p} sizes="(min-width: 64em) 30vw, (min-width: 40em) 46vw, 100vw" headingLevel={2} />
          ))}
        </div>
      ) : (
        <p className="empty">Events will appear here once they are published.</p>
      )}
      <ClosingBand />
    </>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  const { data } = useSite();
  const href = useHref();
  const project = data.project && data.project.slug === slug ? data.project : null;
  const summary = data.projects.find((p) => p.slug === slug);
  if (!project) {
    // Published after the last build and still loading — or not published at all.
    return summary ? <LoadingPage /> : <NotFoundPage />;
  }
  const { pairs, others } = imagePairs(project.images);
  const cover = pairs[0]?.after ?? others[0] ?? null;
  const gallery = pairs.length ? others : others.slice(1);
  const month = monthLabel(project.completedMonth, data.business.locale);
  const more = data.projects.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href={href('/projects/')}>Events</a>
          </li>
          <li aria-current="page">{project.title}</li>
        </ol>
      </nav>
      <section className="project-hero" aria-labelledby="project-title">
        <div className="project-hero-text">
          <h1 id="project-title" className="display page-title">
            {project.title}
          </h1>
          {project.summary ? <p className="page-intro">{project.summary}</p> : null}
          {data.mode !== 'live' ? <p className="demo-note">Demonstration example — stock photographs, not this business's own work.</p> : null}
        </div>
        {cover ? <MediaPicture image={cover} sizes="(min-width: 64em) 58vw, 100vw" priority className="project-cover" /> : null}
      </section>
      <section className="section project-body" aria-label="The event">
        <div className="prose">
          {paragraphs(project.story ?? '').map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <dl className="spec spec--column">
          {project.place ? (
            <div>
              <dt>Place</dt>
              <dd>{project.place}</dd>
            </div>
          ) : null}
          {month ? (
            <div>
              <dt>Month</dt>
              <dd>{month}</dd>
            </div>
          ) : null}
          {project.services.length ? (
            <div>
              <dt>Services</dt>
              <dd>
                <ul className="plain-list">
                  {project.services.map((s) => (
                    <li key={s.slug}>
                      <a href={href(`/services/${s.slug}/`)}>{s.name}</a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>
      </section>
      {pairs.length ? (
        <section className="section" aria-labelledby="before-after-title">
          <div className="section-head">
            <h2 id="before-after-title" className="display section-title">
              Before and after
            </h2>
          </div>
          {pairs.map((pair, i) => (
            <BeforeAfter key={i} before={pair.before} after={pair.after} sizes="(min-width: 80em) 1200px, 100vw" />
          ))}
        </section>
      ) : null}
      {gallery.length ? (
        <section className="section" aria-label="More photographs">
          <div className="gallery">
            {gallery.map((img, i) => (
              <MediaPicture key={i} image={img} sizes="(min-width: 64em) 44vw, 100vw" className="gallery-image" />
            ))}
          </div>
        </section>
      ) : null}
      {more.length ? (
        <section className="section after-dark after-dark--more" aria-labelledby="more-title">
          <div className="section-head">
            <h2 id="more-title" className="display section-title">
              More evenings
            </h2>
          </div>
          <div className="project-grid">
            {more.map((p) => (
              <ProjectTile key={p.slug} project={p} sizes="(min-width: 64em) 30vw, 100vw" />
            ))}
          </div>
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

// ---- About, areas, contact, privacy -----------------------------------------

export function AboutPage() {
  const { data } = useSite();
  const v = data.values;
  const own = image(v, 'about.image');
  const principles = list<{ title?: string; body?: string }>(v, 'about.principles').filter((p) => (p.title ?? '').trim());
  return (
    <>
      <PageHead eyebrow="About" time="17:30" title={text(v, 'about.title')} intro={text(v, 'about.intro')} />
      <section className="section about-body" aria-label="About the business">
        <div className="about-photo">
          {own ? <MediaPicture image={own} sizes="(min-width: 64em) 40vw, 100vw" /> : <BundledPicture id="coupe" sizes="(min-width: 64em) 40vw, 100vw" />}
        </div>
        <div className="prose prose--large">
          {paragraphs(text(v, 'about.body')).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>
      {principles.length ? (
        <section className="section principles-section" aria-labelledby="principles-title">
          <div className="section-head">
            <h2 id="principles-title" className="display section-title">
              How we work
            </h2>
          </div>
          <ol className="principles">
            {principles.map((p, i) => (
              <li key={i}>
                <span className="principle-no" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{p.title}</h3>
                {p.body ? <p>{p.body}</p> : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      <section className="section last-orders last-orders--page" aria-label="Plainly">
        <Plainly />
      </section>
      <ClosingBand />
    </>
  );
}

export function AreasPage() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'areas.image');
  return (
    <>
      <PageHead eyebrow="Home time" time="23:30" title={text(v, 'areas.title') || 'Where we work'} intro={text(v, 'areas.intro')} />
      <div className="wide-image">
        {own ? <MediaPicture image={own} sizes="(min-width: 90em) 1360px, 100vw" priority /> : <BundledPicture id="london-dusk" sizes="(min-width: 90em) 1360px, 100vw" priority />}
      </div>
      <section className="section areas-section" aria-labelledby="area-list-title">
        <div className="section-head">
          <h2 id="area-list-title" className="display section-title">
            Areas and postcode districts
          </h2>
        </div>
        {data.areas.length ? <AreaList headingId="area-list-title" /> : <p className="empty">Ask us whether we work in your area.</p>}
        <p className="section-more">
          <a className="link-arrow" href={href('/quote/')}>
            Somewhere else? Ask anyway
          </a>
        </p>
      </section>
      <ClosingBand />
    </>
  );
}

export function ContactPage() {
  const { data } = useSite();
  const href = useHref();
  const b = data.business;
  const hours = text(data.values, 'contact.hours');
  return (
    <>
      <PageHead eyebrow="Contact" title="Get in touch" intro={text(data.values, 'contact.intro')} />
      <section className="section contact-grid" aria-label="Ways to reach us">
        <div className="contact-card">
          <h2 className="display contact-card-title">{text(data.values, 'home.primaryCta') || 'Plan an event'}</h2>
          <p>The occasion, roughly how many, roughly when, and the help you would like. It is not a booking — a preferred date holds nothing until a proposal is agreed in writing.</p>
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Plan an event'}
          </a>
        </div>
        <dl className="spec spec--column contact-details">
          {b.phone ? (
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={telHref(b.phone)}>{b.phone}</a>
              </dd>
            </div>
          ) : null}
          {b.email ? (
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${b.email}`}>{b.email}</a>
              </dd>
            </div>
          ) : null}
          {b.messagingUrl ? (
            <div>
              <dt>Message</dt>
              <dd>
                <a href={b.messagingUrl} rel="noopener">
                  Send a message
                </a>
              </dd>
            </div>
          ) : null}
          {b.address ? (
            <div>
              <dt>Address</dt>
              <dd>{b.address}</dd>
            </div>
          ) : null}
          {hours ? (
            <div>
              <dt>Hours</dt>
              <dd>{hours}</dd>
            </div>
          ) : null}
        </dl>
        <div className="contact-photo">
          <BundledPicture id="supper-candles" sizes="(min-width: 64em) 30vw, 100vw" />
        </div>
      </section>
      <Faq />
    </>
  );
}

export function PrivacyPage() {
  const { data } = useSite();
  return (
    <>
      <PageHead eyebrow="Privacy" title="Privacy and your request" />
      <section className="section narrow prose" aria-label="Privacy">
        {data.mode !== 'live' ? <p className="demo-note">This is a demonstration website: requests sent here are not sent to anyone, and nothing leaves your browser.</p> : null}
        {paragraphs(text(data.values, 'privacy.body')).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>
    </>
  );
}

export function NotFoundPage() {
  const { data } = useSite();
  const href = useHref();
  return (
    <>
      <PageHead eyebrow="404 · Not on the running order" title="Page not found" intro="This page is not on tonight’s running order — it may have moved, or the address may have a typing mistake." />
      <section className="section narrow" aria-label="Where to go next">
        <ul className="plain-list link-list">
          <li>
            <a className="link-arrow" href={href('/')}>
              Home
            </a>
          </li>
          <li>
            <a className="link-arrow" href={href('/services/')}>
              Services
            </a>
          </li>
          {data.projects.length ? (
            <li>
              <a className="link-arrow" href={href('/projects/')}>
                Events
              </a>
            </li>
          ) : null}
          <li>
            <a className="link-arrow" href={href('/contact/')}>
              Contact
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}

export function LoadingPage() {
  return (
    <section className="section narrow loading" aria-busy="true">
      <p role="status">Loading…</p>
    </section>
  );
}
