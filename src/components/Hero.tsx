import { useHref, useSite } from '../site/context';
import { flag, image, text } from '../site/model';
import { Headline } from './Blocks';
import { BundledPicture, MediaPicture } from './Picture';

/** The home page's cues, in the order of the evening: the hero's programme card lists them. */
export function homeCues(opts: { run: boolean; work: boolean; areas: boolean }) {
  return [
    { time: '17:30', label: 'Arrivals', anchor: 'arrivals', show: true },
    { time: '18:30', label: 'The running order', anchor: 'running-order', show: opts.run },
    { time: '19:30', label: 'Dinner is served', anchor: 'menu', show: true },
    { time: '21:00', label: 'After dark', anchor: 'after-dark', show: opts.work },
    { time: '22:30', label: 'Last orders', anchor: 'last-orders', show: true },
    { time: '23:30', label: 'Home time', anchor: 'home-time', show: opts.areas },
    { time: '00:00', label: 'Carriages', anchor: 'carriages', show: true },
  ].filter((c) => c.show);
}

/**
 * The opening: the hour the idea arrives (16:00), a headline across the
 * page, the long table as a cinematic band, and a programme card pinned to
 * its corner that is the page's own running order — each cue a link to its
 * section.
 */
export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const secondary = text(v, 'home.secondaryLabel');
  const secondaryLink = text(v, 'home.secondaryLink');
  const cues = homeCues({ run: flag(v, 'run.show'), work: data.projects.length > 0, areas: data.areas.length > 0 });
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-top">
        <p className="cue-kicker">
          <span className="cue-time">16:00</span> The idea
        </p>
        {text(v, 'home.eyebrow') ? <p className="hero-eyebrow">{text(v, 'home.eyebrow')}</p> : null}
      </div>
      <div className="hero-main">
        <h1 id="hero-title" className="display hero-title">
          <Headline text={text(v, 'home.headline')} />
        </h1>
        <div className="hero-lede">
          {text(v, 'home.intro') ? <p className="hero-intro">{text(v, 'home.intro')}</p> : null}
          <div className="hero-actions">
            <a className="button button--accent button--large" href={href('/quote/')}>
              {text(v, 'home.primaryCta') || 'Plan an event'}
            </a>
            {secondary && secondaryLink ? (
              <a className="link-arrow" href={secondaryLink.startsWith('#') ? secondaryLink : href(secondaryLink)}>
                {secondary}
              </a>
            ) : null}
          </div>
        </div>
      </div>
      <div className="hero-figure">
        <div className="hero-photo">
          {own ? <MediaPicture image={own} sizes="(min-width: 90em) 1360px, 100vw" priority /> : <BundledPicture id="long-table" sizes="(min-width: 90em) 1360px, 100vw" priority />}
          {!own ? <span className="hero-caption">Demonstration photograph</span> : null}
        </div>
        <nav className="programme" aria-labelledby="programme-title">
          <p id="programme-title" className="programme-title">
            Tonight’s programme
          </p>
          <ol className="programme-list">
            {cues.map((c) => (
              <li key={c.anchor}>
                <a href={`#${c.anchor}`}>
                  <span className="programme-time">{c.time}</span>
                  <span className="programme-label">{c.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
