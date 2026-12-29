import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { LocalLyricsDialog } from '../components/LocalLyricsDialog';
import { getEventBySlug } from '../data/events';
import { getSongBySlug, SONGS } from '../data/songs';
import { useTheme } from '../hooks/useTheme';
import type { Song } from '../types/content';
import { getLocalLyricsRaw, parseRawLyrics } from '../utils/localLyrics';

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}

const FONT_SIZE_KEY = 'tw_sing_font_rem';

export function SingAlongPage() {
  const { eventSlug, songSlug } = useParams();
  const navigate = useNavigate();
  const { isDark: darkStage, toggleTheme } = useTheme();

  const event = eventSlug ? getEventBySlug(eventSlug) : undefined;
  const playlist: Song[] = useMemo(() => {
    if (event) {
      return event.songSlugs
        .map((slug) => getSongBySlug(slug))
        .filter((s): s is Song => Boolean(s));
    }
    if (songSlug) {
      const single = getSongBySlug(songSlug);
      return single ? [single] : SONGS;
    }
    return SONGS;
  }, [event, songSlug]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [fontRem, setFontRem] = useState<number>(() => {
    const saved = Number(window.localStorage.getItem(FONT_SIZE_KEY));
    return Number.isFinite(saved) && saved >= 1.1 && saved <= 2.6 ? saved : 1.55;
  });
  const [wakeLocked, setWakeLocked] = useState(false);
  const [lyricsModalOpen, setLyricsModalOpen] = useState(false);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [eventSlug, songSlug]);

  useEffect(() => {
    window.localStorage.setItem(FONT_SIZE_KEY, String(fontRem));
  }, [fontRem]);

  // Screen Wake Lock with graceful fallback so phones/tablets stay awake during worship
  useEffect(() => {
    let sentinel: WakeLockSentinelLike | null = null;
    let active = true;

    const requestLock = async () => {
      try {
        const nav = navigator as Navigator & {
          wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
        };
        if (nav.wakeLock && document.visibilityState === 'visible') {
          sentinel = await nav.wakeLock.request('screen');
          if (active) setWakeLocked(true);
        }
      } catch {
        if (active) setWakeLocked(false);
      }
    };

    requestLock();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        requestLock();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      active = false;
      document.removeEventListener('visibilitychange', onVisibility);
      sentinel?.release().catch(() => {});
    };
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lyricsModalOpen) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && playlist.length > 1) {
        setCurrentIndex((i) => (i + 1) % playlist.length);
      } else if (e.key === 'ArrowLeft' && playlist.length > 1) {
        setCurrentIndex((i) => (i - 1 + playlist.length) % playlist.length);
      } else if (e.key === '+' || e.key === '=') {
        setFontRem((s) => Math.min(2.6, Number((s + 0.15).toFixed(2))));
      } else if (e.key === '-') {
        setFontRem((s) => Math.max(1.1, Number((s - 0.15).toFixed(2))));
      } else if (e.key === 'Escape') {
        navigate(event ? `/events/${event.slug}` : '/songs');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lyricsModalOpen, playlist.length, navigate, event]);

  const currentSong = playlist[currentIndex] ?? SONGS[0];
  void revision;
  const localRaw = getLocalLyricsRaw(currentSong.slug);
  const localSections = parseRawLyrics(localRaw);
  const hasBundled =
    currentSong.rightsStatus !== 'official-link-only' &&
    Boolean(currentSong.bundledLyrics?.length);
  const sections =
    localSections.length > 0
      ? localSections
      : hasBundled
        ? currentSong.bundledLyrics!
        : [];

  const exitPath = event
    ? `/events/${event.slug}`
    : `/songs/${currentSong.slug}`;

  return (
    <div
      className={`sing-stage${darkStage ? ' sing-stage--dark' : ''}`}
      style={{ ['--lyrics-size' as string]: `${fontRem}rem` }}
    >
      <header className="sing-bar">
        <div className="sing-bar__inner">
          <div className="btn-row">
            <Link to={exitPath} className="btn btn--secondary btn--sm">
              ← Exit
            </Link>
            {playlist.length > 1 ? (
              <select
                aria-label="Choose song in setlist"
                className="select"
                style={{ width: 'auto', minWidth: 200, padding: '0.45rem 0.75rem' }}
                value={currentIndex}
                onChange={(e) => setCurrentIndex(Number(e.target.value))}
              >
                {playlist.map((song, idx) => (
                  <option key={song.slug} value={idx}>
                    {idx + 1}. {song.title}
                  </option>
                ))}
              </select>
            ) : (
              <span className="brand-name">{currentSong.title}</span>
            )}
          </div>

          <div className="btn-row">
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() =>
                setFontRem((s) => Math.max(1.1, Number((s - 0.15).toFixed(2))))
              }
              aria-label="Decrease lyrics text size"
            >
              A−
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() =>
                setFontRem((s) => Math.min(2.6, Number((s + 0.15).toFixed(2))))
              }
              aria-label="Increase lyrics text size"
            >
              A+
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={toggleTheme}
              aria-pressed={darkStage}
            >
              {darkStage ? 'Warm Paper' : 'Stage Dark'}
            </button>
            {currentSong.rightsStatus === 'official-link-only' && (
              <button
                type="button"
                className="btn btn--soft btn--sm"
                onClick={() => setLyricsModalOpen(true)}
              >
                {localRaw ? 'Edit Offline Lyrics' : 'Load Offline Lyrics'}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="sing-content">
        <div className="stack-sm">
          <div className="btn-row">
            {event && <span className="tag tag--accent">{event.shortTitle}</span>}
            {wakeLocked && (
              <span className="tag tag--sage">Screen Awake Active</span>
            )}
          </div>
          <h1>{currentSong.title}</h1>
          <p className="muted">
            {currentSong.artist} · {currentSong.album}
          </p>
        </div>

        {sections.length > 0 ? (
          <div className="stack-lg" aria-label="Song lyrics">
            {sections.map((sec, idx) => (
              <div key={idx} className="lyrics-stanza">
                {sec.section && (
                  <span className="lyrics-stanza__label">{sec.section}</span>
                )}
                {sec.lines.map((line, i) => (
                  <p key={i} className="lyrics-stanza__line">
                    {line}
                  </p>
                ))}
              </div>
            ))}
            <p className="copyright-notice">{currentSong.copyright}</p>
          </div>
        ) : (
          <div className="surface stack-md">
            <h2>Ready for Offline Lyrics</h2>
            <p className="muted">
              No local lyrics are saved on this device for{' '}
              <strong>{currentSong.title}</strong> yet. Because this song is
              link-only, you can open the official lyrics page or paste/import a
              device-only copy for offline worship projection.
            </p>
            <div className="btn-row">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setLyricsModalOpen(true)}
              >
                Paste or Import Offline Lyrics
              </button>
              <a
                href={currentSong.officialLyricsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                {currentSong.officialLyricsUrl.includes('ultimate-guitar.com')
                  ? 'Lyrics & Chords (Ultimate Guitar) ↗'
                  : 'Open Official Lyrics ↗'}
              </a>
              {(() => {
                const secondaryLink = currentSong.sheetMusicLinks.find(
                  (link) => link.url !== currentSong.officialLyricsUrl,
                );
                if (!secondaryLink) return null;
                return (
                  <a
                    href={secondaryLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--soft"
                  >
                    {secondaryLink.label} ↗
                  </a>
                );
              })()}
            </div>
          </div>
        )}

        {/* Reflection & Scripture Footer available offline */}
        <section
          className="surface surface--warm stack-md"
          aria-label="Scriptures and reflection"
        >
          <div className="stack-sm">
            <p className="eyebrow">Between Songs · Ponder &amp; Share</p>
            <h3>{currentSong.scriptures[0]?.reference}</h3>
            {currentSong.scriptures[0] && (
              <p className="theme-callout__quote">
                “{currentSong.scriptures[0].excerpt}”
              </p>
            )}
          </div>
          <ul className="prompt-list">
            {currentSong.reflectionPrompts.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>

        {playlist.length > 1 && (
          <nav
            className="btn-row"
            style={{ justifyContent: 'space-between' }}
            aria-label="Song navigation"
          >
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() =>
                setCurrentIndex(
                  (i) => (i - 1 + playlist.length) % playlist.length
                )
              }
            >
              ← Previous Song
            </button>
            <span className="muted" style={{ fontSize: '0.88rem' }}>
              Song {currentIndex + 1} of {playlist.length}
            </span>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() =>
                setCurrentIndex((i) => (i + 1) % playlist.length)
              }
            >
              Next Song →
            </button>
          </nav>
        )}
      </main>

      <LocalLyricsDialog
        song={currentSong}
        open={lyricsModalOpen}
        onClose={() => setLyricsModalOpen(false)}
        onSaved={() => setRevision((r) => r + 1)}
      />
    </div>
  );
}
