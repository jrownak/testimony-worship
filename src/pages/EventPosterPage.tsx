import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import rejoiceArt from '../assets/rejoice-in-christ.jpg';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { getEventBySlug } from '../data/events';
import { getSongBySlug } from '../data/songs';
import type { Song } from '../types/content';

const PUBLIC_BASE_URL = 'https://jrownak.github.io/testimony-worship';

export function EventPosterPage() {
  const { eventSlug } = useParams();
  const event = eventSlug ? getEventBySlug(eventSlug) : undefined;

  const defaultUrl = event
    ? `${PUBLIC_BASE_URL}/events/${event.slug}`
    : PUBLIC_BASE_URL;

  const [qrUrl, setQrUrl] = useState(defaultUrl);
  const [stationHeadline, setStationHeadline] = useState(
    'Come Sit Around the Piano'
  );

  if (!event) {
    return (
      <section className="section">
        <div className="container container--reading stack-md">
          <h1>Event not found</h1>
          <Link to="/events" className="btn btn--primary">
            Back to Events
          </Link>
        </div>
      </section>
    );
  }

  const songs = event.songSlugs
    .map((slug) => getSongBySlug(slug))
    .filter((s): s is Song => Boolean(s));

  return (
    <section className="section">
      <div className="container poster-shell">
        <div
          className="no-print surface stack-md"
          style={{ width: 'min(100%, 740px)' }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div>
              <p className="eyebrow">Print-Ready Station Card</p>
              <h2>Event QR Poster</h2>
            </div>
            <div className="btn-row">
              <Link
                to={`/events/${event.slug}`}
                className="btn btn--secondary btn--sm"
              >
                ← Back to Event
              </Link>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => window.print()}
              >
                Print / Save PDF
              </button>
            </div>
          </div>

          <div className="grid-2">
            <div className="stack-sm">
              <label
                htmlFor="poster-headline"
                style={{ fontWeight: 600, fontSize: '0.86rem' }}
              >
                Station / Event Headline
              </label>
              <input
                id="poster-headline"
                type="text"
                className="input"
                value={stationHeadline}
                onChange={(e) => setStationHeadline(e.target.value)}
              />
            </div>
            <div className="stack-sm">
              <label
                htmlFor="poster-url"
                style={{ fontWeight: 600, fontSize: '0.86rem' }}
              >
                QR Code Destination URL
              </label>
              <input
                id="poster-url"
                type="url"
                className="input"
                value={qrUrl}
                onChange={(e) => setQrUrl(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Printable 8.5x11 Sheet */}
        <article
          className="poster-sheet"
          aria-label="Printable Event QR Poster"
        >
          <div className="poster-art-strip">
            <img
              src={rejoiceArt}
              alt="Golden sunrise light celebrating Rejoice in Christ"
            />
          </div>

          <div className="stack-sm" style={{ alignItems: 'center' }}>
            <p className="eyebrow">
              Youth Testimony &amp; Worship Events · {event.dateLabel}
            </p>
            <h1>{stationHeadline}</h1>
            <p className="lead" style={{ maxWidth: 520 }}>
              {event.invitation}
            </p>
          </div>

          <div className="poster-qr-frame">
            <QrCodeSvg
              value={qrUrl || defaultUrl}
              size={210}
              label={`Scan to open ${event.shortTitle} songbook`}
            />
          </div>

          <div className="stack-sm" style={{ alignItems: 'center' }}>
            <p style={{ fontWeight: 700, fontSize: '1.05rem' }}>
              Scan to open the song list, lyrics &amp; sheet music
            </p>
            <p
              className="muted"
              style={{ fontSize: '0.88rem', wordBreak: 'break-all' }}
            >
              {qrUrl || defaultUrl}
            </p>
          </div>

          <hr className="poster-divider" />

          {event.themeTitle && (
            <div className="stack-sm" style={{ alignItems: 'center' }}>
              <p className="eyebrow">2027 Youth Theme</p>
              <h2 style={{ fontSize: '1.75rem' }}>“{event.themeTitle}”</h2>
              <p className="theme-callout__quote" style={{ fontSize: '1.08rem' }}>
                “Rejoice in the Lord alway: and again I say, Rejoice.” —{' '}
                {event.themeScripture}
              </p>
            </div>
          )}

          <div className="stack-sm" style={{ alignItems: 'center' }}>
            <p className="eyebrow">Tonight’s Songs</p>
            <p className="muted" style={{ fontSize: '0.96rem' }}>
              {songs.map((s) => s.title).join('  ·  ')}
            </p>
            <p
              className="muted"
              style={{ fontSize: '0.84rem', marginTop: '0.35rem' }}
            >
              {event.location}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
