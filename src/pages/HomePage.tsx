import { Link } from 'react-router-dom';
import { EVENTS } from '../data/events';
import { SONGS } from '../data/songs';

export function HomePage() {
  const featuredEvent = EVENTS[0];

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__content">
            <p className="eyebrow">Testimony Worship</p>
            <h1>Gather around the piano. Learn the words. Grow in Christ.</h1>
            <hr className="hero__divider" />
            <p className="lead">
              A simple, approachable series of Latter-day Saint youth worship
              gatherings—for wards, stakes, multi-stake nights, and inter-faith
              friends. We sing Strive to Be youth music together and at home so
              the words take root, inviting youth to share their testimonies
              whenever they feel ready.
            </p>
            <div className="btn-row">
              <Link
                to={`/events/${featuredEvent.slug}`}
                className="btn btn--primary"
              >
                Springdale Stake Jan 2027 Event
              </Link>
              <Link to="/songs" className="btn btn--secondary">
                Browse Songbook
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight" aria-labelledby="featured-event-heading">
        <div className="container">
          <div className="featured-event">
            <div className="stack-md">
              <div className="btn-row">
                <span className="tag tag--accent">{featuredEvent.settingType} Event</span>
                <span className="tag">{featuredEvent.dateLabel}</span>
                <span className="tag tag--sage">{featuredEvent.location}</span>
              </div>
              <h2 id="featured-event-heading">{featuredEvent.title}</h2>
              <p className="muted">{featuredEvent.summary}</p>
              <div className="btn-row">
                <Link
                  to={`/events/${featuredEvent.slug}`}
                  className="btn btn--primary"
                >
                  Open Event Songbook
                </Link>
                <Link
                  to={`/sing/event/${featuredEvent.slug}`}
                  className="btn btn--soft"
                >
                  Sing-Along Mode
                </Link>
                <Link
                  to={`/events/${featuredEvent.slug}/poster`}
                  className="btn btn--secondary"
                >
                  Print QR Station Card
                </Link>
              </div>
            </div>

            {featuredEvent.themeTitle && (
              <aside className="theme-callout" aria-label="2027 Youth Theme">
                <p className="eyebrow">2027 Youth Theme</p>
                <h3>“{featuredEvent.themeTitle}”</h3>
                <p className="theme-callout__quote">
                  “Rejoice in the Lord alway: and again I say, Rejoice.”
                </p>
                <p className="muted" style={{ fontSize: '0.88rem' }}>
                  —{' '}
                  {featuredEvent.themeScriptureUrl ? (
                    <a
                      href={featuredEvent.themeScriptureUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {featuredEvent.themeScripture} ↗
                    </a>
                  ) : (
                    featuredEvent.themeScripture
                  )}
                </p>
                <p className="muted" style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>
                  {featuredEvent.invitation}
                </p>
              </aside>
            )}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-it-works-heading">
        <div className="container">
          <div className="section-header">
            <div className="stack-sm">
              <p className="eyebrow">How It Works</p>
              <h2 id="how-it-works-heading">Simple, unhurried, and welcoming</h2>
            </div>
          </div>

          <div className="grid-3">
            <article className="surface stack-sm">
              <span className="tag tag--accent" style={{ alignSelf: 'flex-start' }}>
                1. Start Approachable
              </span>
              <h3>Around the Piano</h3>
              <p className="muted">
                No stage pressure or polished performance required. Gather in a
                cultural hall, chapel overflow, or game-night corner where youth
                can listen or sing at their own comfort level.
              </p>
            </article>

            <article className="surface stack-sm">
              <span className="tag tag--sage" style={{ alignSelf: 'flex-start' }}>
                2. Learn Together &amp; At Home
              </span>
              <h3>Words, Sheet Music &amp; Scriptures</h3>
              <p className="muted">
                Every song links directly to official Strive to Be lyrics, PDF
                sheet music, videos, and related scriptures—plus offline
                Sing-Along Mode for piano-station devices.
              </p>
            </article>

            <article className="surface stack-sm">
              <span className="tag tag--gold" style={{ alignSelf: 'flex-start' }}>
                3. Testimony Grows Naturally
              </span>
              <h3>Invited, Never Forced</h3>
              <p className="muted">
                As youth learn Christ-centered music week by week, the Spirit
                testifies of truth and opens natural moments to share personal
                witness with peers and inter-faith friends.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section--tight" aria-labelledby="songs-preview-heading">
        <div className="container">
          <div className="section-header">
            <div className="stack-sm">
              <p className="eyebrow">Featured Songbook</p>
              <h2 id="songs-preview-heading">Starting the 2027 song list</h2>
            </div>
            <Link to="/songs" className="btn btn--secondary btn--sm">
              View All Songs ({SONGS.length})
            </Link>
          </div>

          <div className="grid-2">
            {SONGS.map((song) => (
              <Link
                key={song.slug}
                to={`/songs/${song.slug}`}
                className="card-link"
              >
                <div className="btn-row">
                  <span className="tag tag--accent">{song.year}</span>
                  <span className="tag">{song.album}</span>
                </div>
                <h3>{song.title}</h3>
                <p className="muted" style={{ fontSize: '0.92rem' }}>
                  {song.artist}
                </p>
                <p className="muted" style={{ fontSize: '0.93rem' }}>
                  {song.story[0]}
                </p>
                <span
                  style={{
                    marginTop: 'auto',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: 'var(--accent-primary)',
                  }}
                >
                  Open sheet music, scriptures &amp; story →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
