import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LocalLyricsDialog } from '../components/LocalLyricsDialog';
import { YouTubeEmbed } from '../components/YouTubeEmbed';
import { getSongBySlug } from '../data/songs';
import { getLocalLyricsRaw, parseRawLyrics } from '../utils/localLyrics';

export function SongDetailPage() {
  const { songSlug } = useParams();
  const song = songSlug ? getSongBySlug(songSlug) : undefined;
  const [lyricsModalOpen, setLyricsModalOpen] = useState(false);
  const [revision, setRevision] = useState(0);

  if (!song) {
    return (
      <section className="section">
        <div className="container container--reading stack-md">
          <h1>Song not found</h1>
          <p className="muted">
            We couldn’t find that song in the songbook.
          </p>
          <div>
            <Link to="/songs" className="btn btn--primary">
              Back to Songbook
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Re-read local lyrics whenever revision changes
  void revision;
  const localRaw = getLocalLyricsRaw(song.slug);
  const localSections = parseRawLyrics(localRaw);
  const hasBundledLyrics =
    song.rightsStatus !== 'official-link-only' &&
    Boolean(song.bundledLyrics?.length);
  const activeSections =
    localSections.length > 0
      ? localSections
      : hasBundledLyrics
        ? song.bundledLyrics!
        : [];

  return (
    <section className="section">
      <div className="container stack-lg">
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/songs">Songbook</Link>
            <span aria-hidden="true">/</span>
            <span>{song.title}</span>
          </nav>

          <div className="stack-md" style={{ maxWidth: 800 }}>
            <div className="btn-row">
              <span className="tag tag--accent">{song.year}</span>
              <span className="tag">{song.album}</span>
              {song.tempoNote && <span className="tag tag--sage">{song.tempoNote}</span>}
            </div>
            <h1>{song.title}</h1>
            <p className="lead">
              {song.artist}
              {song.writers ? ` · ${song.writers}` : ''}
            </p>
            <div className="btn-row">
              <Link to={`/sing/song/${song.slug}`} className="btn btn--primary">
                Open Sing-Along Mode
              </Link>
              <a
                href={song.officialLyricsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--soft"
              >
                {song.officialLyricsUrl.includes('churchofjesuschrist.org')
                  ? 'Official Source (ChurchofJesusChrist.org) ↗'
                  : song.officialLyricsUrl.includes('ultimate-guitar.com')
                    ? 'Lyrics & Chords (Ultimate Guitar) ↗'
                    : 'Licensed Sheet Music & Lyrics ↗'}
              </a>
              {song.rightsStatus === 'official-link-only' && (
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => setLyricsModalOpen(true)}
                >
                  {localRaw ? 'Edit Offline Lyrics' : 'Add Offline Lyrics (This Device)'}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="song-layout">
          <div className="stack-lg">
            {/* Official Video */}
            {song.youtubeId && (
              <div className="stack-sm">
                <h2>Listen &amp; Watch</h2>
                <YouTubeEmbed
                  videoId={song.youtubeId}
                  title={`${song.title} — ${song.artist}`}
                />
              </div>
            )}

            {/* Lyrics Card */}
            <div className="surface stack-md">
              <div className="section-header" style={{ marginBottom: 0 }}>
                <div>
                  <p className="eyebrow">Words &amp; Sing-Along</p>
                  <h2>Lyrics</h2>
                </div>
                {activeSections.length > 0 && (
                  <span className="tag tag--sage">
                    {localSections.length > 0
                      ? 'Custom Local Copy'
                      : 'Available Offline'}
                  </span>
                )}
              </div>

              {activeSections.length > 0 ? (
                <div className="stack-md">
                  {activeSections.map((sec, idx) => (
                    <div key={idx} className="lyrics-stanza">
                      {sec.section && (
                        <span className="lyrics-stanza__label">{sec.section}</span>
                      )}
                      {sec.lines.map((line, i) => (
                        <p
                          key={i}
                          className="lyrics-stanza__line"
                          style={{ fontSize: '1.16rem' }}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  ))}
                  <div className="btn-row" style={{ paddingTop: '0.5rem' }}>
                    <Link
                      to={`/sing/song/${song.slug}`}
                      className="btn btn--primary btn--sm"
                    >
                      Launch Full-Screen Sing-Along
                    </Link>
                    {song.rightsStatus === 'official-link-only' && (
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => setLyricsModalOpen(true)}
                      >
                        Manage Local Lyrics
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="stack-md">
                  <p className="muted">
                    To respect copyright, lyrics for <strong>{song.title}</strong>{' '}
                    are linked directly to the official source rather than
                    redistributed here.
                  </p>
                  <p className="muted" style={{ fontSize: '0.92rem' }}>
                    Preparing a worship device for offline use? You can save a
                    private, device-only copy of the lyrics in your browser so
                    Sing-Along Mode works even without Wi-Fi.
                  </p>
                  <div className="btn-row">
                    <a
                      href={song.officialLyricsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary btn--sm"
                    >
                      View Official Lyrics ↗
                    </a>
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={() => setLyricsModalOpen(true)}
                    >
                      Load Offline Lyrics on This Device
                    </button>
                  </div>
                </div>
              )}

              <p className="copyright-notice">{song.copyright}</p>
            </div>

            {/* Story & Meaning */}
            <div className="surface stack-md">
              <div>
                <p className="eyebrow">Background</p>
                <h2>Story &amp; Meaning</h2>
              </div>
              {song.story.map((paragraph, i) => (
                <p key={i} style={{ color: 'var(--ink-secondary)' }}>
                  {paragraph}
                </p>
              ))}

              <div className="stack-sm" style={{ paddingTop: '0.5rem' }}>
                <h3>Ponder &amp; Testimony Prompts</h3>
                <ul className="prompt-list">
                  {song.reflectionPrompts.map((prompt, i) => (
                    <li key={i}>{prompt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Sheet Music & Scriptures */}
          <aside className="stack-lg">
            <div className="surface stack-md">
              <div>
                <p className="eyebrow">Play &amp; Lead Music</p>
                <h2>Sheet Music &amp; Official Links</h2>
              </div>
              {song.keySignature && (
                <p className="muted" style={{ fontSize: '0.9rem' }}>
                  {song.keySignature}
                </p>
              )}
              <div className="stack-sm">
                {song.sheetMusicLinks.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary"
                    style={{ justifyContent: 'space-between', width: '100%' }}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
                <a
                  href={song.officialMusicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--soft"
                  style={{ justifyContent: 'space-between', width: '100%' }}
                >
                  <span>
                    {song.officialMusicUrl.includes('churchofjesuschrist.org')
                      ? 'Church Music Library Page'
                      : 'Official Audio / Video'}
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="surface stack-md">
              <div>
                <p className="eyebrow">Scripture Connections</p>
                <h2>Related Scriptures</h2>
              </div>
              <div className="stack-md">
                {song.scriptures.map((sc) => (
                  <article key={sc.reference} className="scripture-card">
                    <a
                      href={sc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontWeight: 700, fontSize: '0.95rem' }}
                    >
                      {sc.reference} ↗
                    </a>
                    <p className="scripture-card__excerpt">“{sc.excerpt}”</p>
                    <p className="muted" style={{ fontSize: '0.88rem' }}>
                      {sc.connection}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <LocalLyricsDialog
        song={song}
        open={lyricsModalOpen}
        onClose={() => setLyricsModalOpen(false)}
        onSaved={() => setRevision((r) => r + 1)}
      />
    </section>
  );
}
