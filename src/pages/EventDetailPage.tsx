import { Link, useParams } from 'react-router-dom';
import rejoiceArt from '../assets/rejoice-in-christ.jpg';
import { getEventBySlug } from '../data/events';
import { getSongBySlug } from '../data/songs';
import type { Song } from '../types/content';
import { getLocalLyricsRaw } from '../utils/localLyrics';

export function EventDetailPage() {
  const { eventSlug } = useParams();
  const event = eventSlug ? getEventBySlug(eventSlug) : undefined;

  if (!event) {
    return (
      <section className="section">
        <div className="container container--reading stack-md">
          <h1>Event not found</h1>
          <p className="muted">
            We couldn’t find that event page. Browse all upcoming Youth
            Testimony &amp; Worship Events below.
          </p>
          <div>
            <Link to="/events" className="btn btn--primary">
              View All Events
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const eventSongs = event.songSlugs
    .map((slug) => getSongBySlug(slug))
    .filter((s): s is Song => Boolean(s));

  return (
    <section className="section">
      <div className="container stack-lg">
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/events">Events</Link>
            <span aria-hidden="true">/</span>
            <span>{event.shortTitle}</span>
          </nav>

          <div className="stack-md" style={{ maxWidth: 800 }}>
            <div className="btn-row">
              <span className="tag tag--accent">{event.settingType} Event</span>
              <span className="tag">{event.dateLabel}</span>
              <span className="tag tag--sage">{event.location}</span>
            </div>
            <h1>{event.title}</h1>
            <p className="lead">{event.summary}</p>
            <div className="btn-row">
              <Link
                to={`/sing/event/${event.slug}`}
                className="btn btn--primary"
              >
                Open Sing-Along Mode
              </Link>
              <Link
                to={`/events/${event.slug}/poster`}
                className="btn btn--secondary"
              >
                Print Station QR Poster
              </Link>
            </div>
          </div>
        </div>

        {event.themeTitle && (
          <div className="surface surface--warm stack-md">
            <div className="theme-banner-art">
              <img
                src={rejoiceArt}
                alt="Golden morning sunrise breaking over peaceful hills celebrating the 2027 Rejoice in Christ theme"
                className="theme-banner-art__img"
              />
            </div>
            <div className="stack-sm">
              <p className="eyebrow">2027 Youth Theme Focus</p>
              <h2>
                “{event.themeTitle}”{' '}
                {event.themeScripture && (
                  <span className="muted" style={{ fontSize: '1.1rem' }}>
                    —{' '}
                    {event.themeScriptureUrl ? (
                      <a
                        href={event.themeScriptureUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {event.themeScripture} ↗
                      </a>
                    ) : (
                      event.themeScripture
                    )}
                  </span>
                )}
              </h2>
              <p className="muted">{event.invitation}</p>
            </div>
          </div>
        )}

        <div className="stack-md">
          <h2>How the Evening Flows</h2>
          <div className="grid-2">
            {event.segments.map((seg) => (
              <article key={seg.step} className="surface stack-sm">
                <span className="tag tag--accent" style={{ alignSelf: 'flex-start' }}>
                  {seg.step}
                </span>
                <h3>{seg.title}</h3>
                <p className="muted">{seg.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="stack-md">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="stack-sm">
              <p className="eyebrow">Event Songbook</p>
              <h2>Songs for This Gathering</h2>
            </div>
            <Link
              to={`/sing/event/${event.slug}`}
              className="btn btn--soft btn--sm"
            >
              Launch Full Setlist in Sing-Along Mode
            </Link>
          </div>

          <div className="stack-sm">
            {eventSongs.map((song, idx) => {
              const hasOfflineLyrics =
                Boolean(song.bundledLyrics?.length) ||
                Boolean(getLocalLyricsRaw(song.slug));

              return (
                <div key={song.slug} className="setlist-item">
                  <div className="setlist-item__left">
                    <span className="setlist-num">{idx + 1}.</span>
                    <div className="stack-sm" style={{ gap: '0.2rem' }}>
                      <Link
                        to={`/songs/${song.slug}`}
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.25rem',
                          fontWeight: 600,
                          textDecoration: 'none',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        {song.title}
                      </Link>
                      <span className="muted" style={{ fontSize: '0.88rem' }}>
                        {song.artist} · {song.album}
                      </span>
                    </div>
                  </div>

                  <div className="btn-row">
                    {hasOfflineLyrics && (
                      <span className="tag tag--sage">Lyrics Ready Offline</span>
                    )}
                    <Link
                      to={`/sing/song/${song.slug}`}
                      className="btn btn--secondary btn--sm"
                    >
                      Sing Along
                    </Link>
                    <Link
                      to={`/songs/${song.slug}`}
                      className="btn btn--soft btn--sm"
                    >
                      Lyrics, Sheet Music &amp; Story
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="muted" style={{ fontSize: '0.9rem' }}>
            {event.stationNote}
          </p>
        </div>
      </div>
    </section>
  );
}
