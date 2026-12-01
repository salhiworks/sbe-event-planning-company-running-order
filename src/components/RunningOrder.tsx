// The Running Order — Halfpast's signature (DESIGN.md). An occasion's evening
// as a cue sheet: before the day, then the day itself by the clock. Choose the
// occasion and the kind of help; each cue says whether the planner carries it
// (a filled dot, the accent rule, the business's name) or whether it stays
// yours (a ring, "Yours"), the sheet counts them, says when the planner comes
// in, and opens the request with the service and the occasion chosen.
// Native radio buttons (keyboard and screen readers as they are), rendered at
// build time with the defaults so nothing moves when the page becomes
// interactive; without JavaScript the switches are hidden and a plain link per
// kind of help is shown instead.
import { useState } from 'react';
import { useHref, useSite } from '../site/context';
import { text } from '../site/model';
import { cuesOf, lowerFirst, occasionLabel, occasionsWithCues, offeredScopes, type Cue, type OccasionId, type ScopeId } from '../site/running-order';

function CueRow({ cue, carried, carrier }: { cue: Cue; carried: boolean; carrier: string }) {
  return (
    <li className={`ro-cue${carried ? ' ro-cue--ours' : ' ro-cue--yours'}${cue.onTheDay ? ' ro-cue--clock' : ''}`}>
      <span className="ro-time">{cue.time}</span>
      <span className="ro-what">
        <span className="ro-cue-title">{cue.cue}</span>
        {cue.note ? <span className="ro-note">{cue.note}</span> : null}
      </span>
      <span className="ro-who">
        <span className="ro-dot" aria-hidden="true" />
        <span className="ro-who-label">{carried ? carrier : 'Yours'}</span>
      </span>
    </li>
  );
}

export function RunningOrder({ initialScope, kicker, headingId = 'running-order-title', id = 'running-order' }: { initialScope?: ScopeId; kicker?: { time: string; label: string }; headingId?: string; id?: string }) {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const name = id;
  const occasions = occasionsWithCues(v);
  const scopes = offeredScopes(data.services.map((s) => s.slug));
  const [occasionId, setOccasion] = useState<OccasionId | null>(occasions[0]?.id ?? null);
  const [scopeId, setScope] = useState<ScopeId | null>(scopes.find((s) => s.id === initialScope)?.id ?? scopes[0]?.id ?? null);
  const occasion = occasions.find((o) => o.id === occasionId) ?? occasions[0];
  const scope = scopes.find((s) => s.id === scopeId) ?? scopes[0];
  if (!occasion || !scope) return null;
  const service = data.services.find((s) => s.slug === scope.service)!;
  const cues = cuesOf(v, occasion.id);
  const before = cues.filter((c) => !c.onTheDay);
  const day = cues.filter((c) => c.onTheDay);
  const ours = cues.filter((c) => c.carried[scope.id]).length;
  const carrier = data.business.name || 'Us';
  const label = occasionLabel(v, occasion);
  const ask = `/quote/?service=${encodeURIComponent(service.slug)}&event=${encodeURIComponent(occasion.eventType)}`;
  const join = text(v, `run.join.${scope.id}`) || scope.join;
  const title = text(v, 'run.title') || 'The running order';
  const intro = text(v, 'run.intro');
  const disclaimer = text(v, 'run.disclaimer');
  return (
    <section className="ro" id={id} aria-labelledby={headingId} data-occasion={occasion.id} data-scope={scope.id}>
      <div className="ro-inner">
        <div className="ro-panel">
          {kicker ? (
            <p className="cue-kicker">
              <span className="cue-time">{kicker.time}</span> {kicker.label}
            </p>
          ) : null}
          <h2 id={headingId} className="display ro-title">
            {title}
          </h2>
          {intro ? <p className="ro-intro">{intro}</p> : null}
          <div className="ro-switches js-only">
            {occasions.length > 1 ? (
              <fieldset className="ro-switch">
                <legend>The occasion</legend>
                <div className="ro-options">
                  {occasions.map((o) => (
                    <label key={o.id} className="ro-option">
                      <input type="radio" name={`${name}-occasion`} value={o.id} checked={o.id === occasion.id} onChange={() => setOccasion(o.id)} />
                      <span>{occasionLabel(v, o)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : null}
            {scopes.length > 1 ? (
              <fieldset className="ro-switch">
                <legend>Our part</legend>
                <div className="ro-options">
                  {scopes.map((s) => (
                    <label key={s.id} className="ro-option">
                      <input type="radio" name={`${name}-scope`} value={s.id} checked={s.id === scope.id} onChange={() => setScope(s.id)} />
                      <span>{s.name}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : null}
          </div>
          <div className="ro-summary">
            <p className="ro-count" aria-live="polite">
              <span className="ro-count-n">{ours}</span>
              <span className="ro-count-of">
                of {cues.length} cues carried by {carrier}
                <span className="visually-hidden">
                  {' '}
                  — {service.name.toLowerCase()}, {lowerFirst(label)}
                </span>
              </span>
            </p>
            <p className="ro-join">
              <span className="ro-join-label">When we come in</span> {join}
            </p>
            <a className="button button--accent ro-ask" href={href(ask)}>
              Ask about {service.name.toLowerCase()} for {lowerFirst(label)}
            </a>
          </div>
          <ul className="ro-nojs nojs-only plain-list" aria-label="Ask about a kind of help">
            {scopes.map((s) => (
              <li key={s.id}>
                <a className="link-arrow" href={href(`/quote/?service=${encodeURIComponent(s.service)}&event=${encodeURIComponent(occasion.eventType)}`)}>
                  Ask about {data.services.find((x) => x.slug === s.service)!.name.toLowerCase()}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="ro-sheet">
          <p className="ro-sheet-head">
            <span className="ro-sheet-name">{label}</span>
            <span className="ro-sheet-scope">{service.name}</span>
          </p>
          <ul className="ro-legend" aria-label="Key">
            <li className="ro-legend-ours">
              <span className="ro-dot" aria-hidden="true" /> {carrier} carries it
            </li>
            <li className="ro-legend-yours">
              <span className="ro-dot" aria-hidden="true" /> Yours, from the plan
            </li>
          </ul>
          {before.length ? (
            <>
              <h3 className="ro-phase">Before the day</h3>
              <ol className="ro-cues">
                {before.map((c, i) => (
                  <CueRow key={`b${i}`} cue={c} carried={c.carried[scope.id]} carrier={carrier} />
                ))}
              </ol>
            </>
          ) : null}
          {day.length ? (
            <>
              <h3 className="ro-phase">On the day</h3>
              <ol className="ro-cues">
                {day.map((c, i) => (
                  <CueRow key={`d${i}`} cue={c} carried={c.carried[scope.id]} carrier={carrier} />
                ))}
              </ol>
            </>
          ) : null}
          {disclaimer ? <p className="ro-small">{disclaimer}</p> : null}
        </div>
      </div>
    </section>
  );
}
