import { Link } from 'react-router-dom';
import { getEvents } from '../data/events';

export function EventsPage() {
  const events = getEvents();
  return (
    <section className="section">
      <div className="container">
        <div className="stack-md" style={{ maxWidth: 720, marginBottom: '2.25rem' }}>
          <p className="eyebrow">Gatherings</p>
          <h1>Youth Testimony &amp; Worship Events</h1>
          <p className="lead">
            From approachable ward gatherings and stake game-night stations to
            multi-stake and inter-faith worship nights with full bands and
            singers. Each event includes its own songbook, offline Sing-Along
            Mode, and printable QR card.
          </p>
        </div>

        <div className="stack-md">
          {events.map((ev) => (
            <article key={ev.slug} className="surface stack-md">
              <div className="btn-row">
                <span className="tag tag--accent">{ev.settingType} Event</span>
                <span className="tag">{ev.dateLabel}</span>
                <span className="tag tag--sage">{ev.location}</span>
              </div>
              <h2>{ev.title}</h2>
              <p className="muted">{ev.summary}</p>
              <div className="btn-row">
                <Link to={`/events/${ev.slug}`} className="btn btn--primary">
                  View Event &amp; Song List ({ev.songSlugs.length})
                </Link>
                <Link to={`/sing/event/${ev.slug}`} className="btn btn--soft">
                  Open Sing-Along Mode
                </Link>
                <Link
                  to={`/events/${ev.slug}/poster`}
                  className="btn btn--secondary"
                >
                  Printable QR Card
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
