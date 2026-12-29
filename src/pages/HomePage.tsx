import { Link } from 'react-router-dom';
import rejoiceArt from '../assets/rejoice-in-christ.jpg';
import saviorArt from '../assets/savior-light.jpg';
import { EVENTS } from '../data/events';
import { SONGS } from '../data/songs';

export function HomePage() {
  const featuredEvent = EVENTS[0];

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero__content">
              <p className="eyebrow">Youth Testimony &amp; Worship Events</p>
              <h1>
                <span className="hero__headline-line">Gather in music.</span>
                <span className="hero__headline-line">Grow in testimony.</span>
                <span className="hero__headline-line">Rejoice in Christ.</span>
              </h1>
              <hr className="hero__divider" />
              <p className="lead">
                Approachable, Christ-centered worship gatherings for Latter-day
                Saint youth and friends—from simple, cozy evenings around a
                piano in a ward to full-stage worship nights with bands and
                singers across stakes or inter-faith communities. As we sing and
                learn the words together and at home, our testimonies grow and
                youth are warmly invited to share as they feel comfortable.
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

            <figure className="hero-art-card">
              <img
                src={saviorArt}
                alt="Soft watercolor illustration of Jesus Christ in warm golden morning light with welcoming outstretched hands"
                className="hero-art-card__img"
              />
              <figcaption className="hero-art-card__caption">
                <span className="hero-art-card__quote">
                  “Rejoice in the Lord alway: and again I say, Rejoice.”
                </span>
                <span className="hero-art-card__ref">— Philippians 4:4</span>
              </figcaption>
            </figure>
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
                <div className="theme-banner-art theme-banner-art--compact">
                  <img
                    src={rejoiceArt}
                    alt="Radiant golden sunrise light breaking over peaceful hills celebrating the 2027 Rejoice in Christ theme"
                    className="theme-banner-art__img"
                    loading="lazy"
                  />
                </div>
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
                <p className="muted" style={{ fontSize: '0.9rem' }}>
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
                1. Start Where You Are
              </span>
              <h3>Intimate or Full Stage</h3>
              <p className="muted">
                Start simple with a few youth gathered around a piano, or scale
                up to a stake or inter-faith evening with worship leaders,
                singers, and a full band. Every setting stays warm, approachable,
                and centered on Jesus Christ.
              </p>
            </article>

            <article className="surface stack-sm">
              <span className="tag tag--sage" style={{ alignSelf: 'flex-start' }}>
                2. Learn Together &amp; At Home
              </span>
              <h3>Lyrics, Sheet Music &amp; Scriptures</h3>
              <p className="muted">
                Every song includes lyrics (ready offline in Sing-Along Mode),
                official PDF sheet music, videos, scriptures, and reflection
                prompts so youth can listen and learn all week long.
              </p>
            </article>

            <article className="surface stack-sm">
              <span className="tag tag--gold" style={{ alignSelf: 'flex-start' }}>
                3. Testimony Grows Naturally
              </span>
              <h3>Invited, Never Forced</h3>
              <p className="muted">
                As youth sing Christ-centered music together, the Spirit
                testifies of truth and opens natural, pressure-free moments to
                share personal witness with peers and friends.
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
            {SONGS.slice(0, 4).map((song) => (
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
                  Open lyrics, sheet music &amp; story →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
